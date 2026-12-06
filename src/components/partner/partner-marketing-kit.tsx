"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download, Film, Image as ImageIcon, Lightbulb, Mail, MessageSquareQuote, Play, QrCode, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  KIT_CARD_DESIGNS,
  KIT_CARD_FORMATS,
  KIT_CHANNEL_LABELS,
  KIT_GUIDELINES,
  KIT_MEDIA,
  kitCalendar,
  kitObjections,
  kitPitch,
  kitPosts,
  kitProofPoints,
  kitScripts,
  kitShareLink,
  type KitCardFormat,
  type KitChannel,
  type PartnerKitContext,
} from "@/lib/partner-kit-content";

/* ---------------------------------------------------------------- small parts */

function useCopy(): [string | null, (key: string, text: string) => void] {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (key: string, text: string) => {
    void navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(key);
        window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
      })
      .catch(() => {});
  };
  return [copied, copy];
}

function CopyButton({ id, text, copied, onCopy, label = "Copy", primary = false }: { id: string; text: string; copied: string | null; onCopy: (k: string, t: string) => void; label?: string; primary?: boolean }) {
  const done = copied === id;
  return (
    <button
      type="button"
      onClick={() => onCopy(id, text)}
      className={cn(
        "inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors",
        primary ? "bg-accent text-white hover:opacity-90" : "border border-border bg-card text-heading hover:bg-accent-subtle",
        done && "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50"
      )}
    >
      {done ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      {done ? "Copied" : label}
    </button>
  );
}

function Section({ id, icon, title, intro, children }: { id: string; icon: ReactNode; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent" aria-hidden>
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-heading">{title}</h2>
          {intro ? <p className="mt-1 text-sm leading-relaxed text-muted">{intro}</p> : null}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

const NAV = [
  { id: "kit-start", label: "Start here" },
  { id: "kit-graphics", label: "Share graphics" },
  { id: "kit-posts", label: "Ready-made posts" },
  { id: "kit-video", label: "Video scripts" },
  { id: "kit-pitch", label: "What to say" },
  { id: "kit-media", label: "Videos, screenshots, logos" },
  { id: "kit-plan", label: "30-day plan" },
  { id: "kit-rules", label: "Guidelines" },
];

/* ---------------------------------------------------------------- the kit */

/**
 * The partner marketing kit: personalized share graphics, ready-made posts for every channel,
 * video scripts, talking points, downloadable media and a 30-day plan. `cardQuery` is added to
 * share-card URLs (the platform preview passes ?partner=<id>).
 */
export function PartnerMarketingKit({ ctx, cardQuery = "", helpEmail, preview = false }: { ctx: PartnerKitContext; cardQuery?: string; helpEmail: string; preview?: boolean }) {
  const [copied, copy] = useCopy();
  const shareLink = kitShareLink(ctx);
  const posts = useMemo(() => kitPosts(ctx), [ctx]);
  const scripts = useMemo(() => kitScripts(ctx), [ctx]);
  const pitch = useMemo(() => kitPitch(ctx), [ctx]);
  const proof = useMemo(() => kitProofPoints(ctx), [ctx]);
  const objections = useMemo(() => kitObjections(ctx), [ctx]);
  const calendar = useMemo(() => kitCalendar(), []);
  const channels = useMemo(() => Array.from(new Set(posts.map((p) => p.channel))), [posts]);
  const [channel, setChannel] = useState<KitChannel | "all">("all");
  const shown = channel === "all" ? posts : posts.filter((p) => p.channel === channel);
  const [format, setFormat] = useState<KitCardFormat>("square");
  const [qr, setQr] = useState<string | null>(null);

  useEffect(() => {
    QRCode.toDataURL(shareLink, { margin: 2, width: 1024, color: { dark: "#0B1124", light: "#FFFFFF" } })
      .then(setQr)
      .catch(() => setQr(null));
  }, [shareLink]);

  // 30-day plan progress, per partner, in this browser only.
  const planKey = `sp-partner-kit-plan:${ctx.referralCode}`;
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(planKey);
      if (raw) setDone(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      /* storage blocked */
    }
  }, [planKey]);
  const toggle = (k: string) =>
    setDone((d) => {
      const next = { ...d, [k]: !d[k] };
      try {
        window.localStorage.setItem(planKey, JSON.stringify(next));
      } catch {
        /* storage blocked */
      }
      return next;
    });
  const totalTasks = calendar.reduce((a, w) => a + w.tasks.length, 0);
  const doneCount = Object.values(done).filter(Boolean).length;

  const cardUrl = (design: string, fmt: KitCardFormat, download = false) => {
    const q = new URLSearchParams({ design, format: fmt });
    if (download) q.set("download", "1");
    return `/api/partner/kit/card?${q.toString()}${cardQuery ? `&${cardQuery}` : ""}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="overflow-hidden rounded-2xl bg-[#0B1124] p-6 text-white sm:p-8" style={{ backgroundImage: "radial-gradient(ellipse 60% 80% at 100% 0%, rgba(99,102,241,0.55), transparent 60%), radial-gradient(ellipse 50% 60% at 0% 100%, rgba(168,85,247,0.35), transparent 60%)" }}>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">{preview ? `Preview: ${ctx.brandName}` : "Partner marketing kit"}</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Everything you need to share ShootPortal</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-indigo-100">
          Graphics, posts, emails and video scripts, already filled in with your link{ctx.offerShort ? ` and your discount (${ctx.offerShort})` : ""}. Copy, post, done. You earn{" "}
          <strong className="text-white">{ctx.commissionPct}%</strong> of every payment from the businesses you refer, for as long as they stay subscribed.
        </p>
        <div className="mt-5 grid gap-3 lg:grid-cols-[1fr_auto]">
          <div className="space-y-2">
            <div className="flex min-w-0 flex-col gap-2 rounded-xl bg-white/10 p-2 sm:flex-row sm:items-center">
              <span className="px-2 text-xs font-semibold uppercase tracking-wide text-indigo-200">{ctx.landingUrl ? "Your page" : "Your link"}</span>
              <code className="min-w-0 flex-1 truncate px-2 text-sm">{shareLink}</code>
              <CopyButton id="hero-link" text={shareLink} copied={copied} onCopy={copy} label="Copy link" primary />
            </div>
            {ctx.landingUrl ? (
              <p className="px-1 text-xs text-indigo-200">
                Short link for bios and signatures: <span className="font-mono text-indigo-100">{ctx.link.replace(/^https?:\/\//, "")}</span>{" "}
                <button type="button" onClick={() => copy("hero-ref", ctx.link)} className="font-medium text-white underline underline-offset-2">
                  {copied === "hero-ref" ? "Copied" : "Copy"}
                </button>
              </p>
            ) : null}
            {ctx.promoCode ? (
              <p className="px-1 text-xs text-indigo-200">
                Promo code people can type at signup: <span className="font-mono text-white">{ctx.promoCode}</span>
              </p>
            ) : null}
          </div>
          {qr ? (
            <a href={qr} download={`shootportal-${ctx.referralCode}-qr.png`} className="flex items-center gap-3 rounded-xl bg-white/10 p-2 pr-4 hover:bg-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element -- data URL */}
              <img src={qr} alt={`QR code for ${shareLink}`} className="h-16 w-16 rounded-lg bg-white" />
              <span className="text-sm">
                <span className="block font-semibold">QR code</span>
                <span className="text-xs text-indigo-200">Download for flyers, business cards and slides</span>
              </span>
            </a>
          ) : null}
        </div>
      </div>

      {/* In-page nav */}
      <nav aria-label="Kit sections" className="sticky top-0 z-10 -mx-1 flex gap-1 overflow-x-auto bg-[var(--color-background,#F8FAFC)]/95 px-1 py-2 backdrop-blur">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className="shrink-0 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted hover:text-heading">
            {n.label}
          </a>
        ))}
      </nav>

      <Section id="kit-start" icon={<Sparkles className="h-5 w-5" />} title="Start here: your first share in 5 minutes" intro="Partners who share in their first week are the ones who get their first referral. Do these three things today.">
        <ol className="grid gap-3 md:grid-cols-3">
          {[
            { n: 1, t: "Put your link where people already look", d: "Your Instagram bio, your website footer and your email signature. Set it once, it works forever." },
            { n: 2, t: "Post one thing", d: "Grab the \"still using Drive links?\" post below and share it in one group you're active in. Two minutes." },
            { n: 3, t: "Answer one question", d: "Next time someone asks \"how do you deliver photos?\", paste the reply template. Those readers are already looking." },
          ].map((s) => (
            <li key={s.n} className="rounded-xl border border-border bg-subtle/40 p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white">{s.n}</span>
              <p className="mt-2 text-sm font-semibold text-heading">{s.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Email signature line</p>
            <p className="mt-1 text-sm text-heading">I deliver and get paid with ShootPortal. Try it free: {ctx.link}</p>
            <div className="mt-2">
              <CopyButton id="sig" text={`I deliver and get paid with ShootPortal. Try it free: ${ctx.link}`} copied={copied} onCopy={copy} />
            </div>
          </div>
          <div className="rounded-xl border border-border p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Bio line</p>
            <p className="mt-1 text-sm text-heading">📸 Run your photo business on ShootPortal{ctx.offerShort ? ` (${ctx.offerShort})` : ""} 👇</p>
            <div className="mt-2">
              <CopyButton id="bio" text={`📸 Run your photo business on ShootPortal${ctx.offerShort ? ` (${ctx.offerShort})` : ""} 👇`} copied={copied} onCopy={copy} />
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="kit-graphics"
        icon={<ImageIcon className="h-5 w-5" />}
        title="Share graphics, made for you"
        intro={`Each graphic has your name${ctx.offerShort ? ", your discount" : ""} and a QR code to your link. Pick a size, then download.`}
      >
        <div role="tablist" aria-label="Graphic size" className="flex flex-wrap gap-1">
          {(Object.keys(KIT_CARD_FORMATS) as KitCardFormat[]).map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={format === f}
              onClick={() => setFormat(f)}
              className={cn("min-h-9 rounded-full px-3 text-sm font-medium", format === f ? "bg-slate-900 text-white" : "bg-subtle text-muted hover:text-heading")}
            >
              {KIT_CARD_FORMATS[f].label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">
          {KIT_CARD_FORMATS[format].width} × {KIT_CARD_FORMATS[format].height}px. {KIT_CARD_FORMATS[format].hint}.
        </p>
        <div className={cn("mt-4 grid gap-4", format === "story" ? "grid-cols-2 md:grid-cols-3" : format === "landscape" ? "md:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3")}>
          {KIT_CARD_DESIGNS.map((d) => (
            <figure key={`${d.id}-${format}`} className="overflow-hidden rounded-xl border border-border bg-subtle">
              {/* eslint-disable-next-line @next/next/no-img-element -- generated PNG */}
              <img
                src={cardUrl(d.id, format)}
                alt={d.headline}
                loading="lazy"
                className="w-full bg-slate-900 object-cover"
                style={{ aspectRatio: `${KIT_CARD_FORMATS[format].width} / ${KIT_CARD_FORMATS[format].height}` }}
              />
              <figcaption className="flex items-center justify-between gap-2 p-3">
                <span className="truncate text-xs text-muted">{d.eyebrow}</span>
                <a href={cardUrl(d.id, format, true)} className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-accent-subtle">
                  <Download className="h-4 w-4" aria-hidden />
                  PNG
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="kit-posts" icon={<MessageSquareQuote className="h-5 w-5" />} title="Ready-made posts" intro="Written for photographers, filled in with your link. Copy as is, or change a few words so it sounds like you.">
        <div role="tablist" aria-label="Channel" className="flex flex-wrap gap-1">
          {(["all", ...channels] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={channel === c}
              onClick={() => setChannel(c)}
              className={cn("min-h-9 rounded-full px-3 text-sm font-medium", channel === c ? "bg-slate-900 text-white" : "bg-subtle text-muted hover:text-heading")}
            >
              {c === "all" ? `All (${posts.length})` : KIT_CHANNEL_LABELS[c]}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {shown.map((p) => (
            <article key={p.id} className="flex flex-col rounded-xl border border-border">
              <header className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">{KIT_CHANNEL_LABELS[p.channel]}</p>
                  <h3 className="text-sm font-semibold text-heading">{p.title}</h3>
                  <p className="mt-0.5 text-xs text-muted">{p.when}</p>
                </div>
                <CopyButton id={p.id} text={p.subject ? `Subject: ${p.subject}\n\n${p.text}` : p.text} copied={copied} onCopy={copy} />
              </header>
              {p.subject ? (
                <p className="border-b border-border bg-subtle/40 px-4 py-2 text-sm">
                  <span className="text-muted">Subject: </span>
                  <span className="font-medium text-heading">{p.subject}</span>
                </p>
              ) : null}
              <p className="flex-1 whitespace-pre-wrap px-4 py-3 text-sm leading-relaxed text-foreground">{p.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="kit-video" icon={<Film className="h-5 w-5" />} title="Video scripts" intro="Short video gets the most clicks. Film on your phone with your own work; each line tells you what to say and what to show.">
        <div className="space-y-4">
          {scripts.map((s) => (
            <article key={s.id} className="rounded-xl border border-border">
              <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3">
                <div>
                  <h3 className="text-sm font-semibold text-heading">{s.title}</h3>
                  <p className="text-xs text-muted">
                    {s.length}. {s.when}
                  </p>
                </div>
                <CopyButton id={s.id} text={s.beats.map((b) => `${b.label}\nSay: ${b.say}\nShow: ${b.show}`).join("\n\n")} copied={copied} onCopy={copy} label="Copy script" />
              </header>
              <ol className="divide-y divide-border">
                {s.beats.map((b) => (
                  <li key={b.label} className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-[150px_1fr_1fr] sm:gap-4">
                    <span className="font-medium text-heading">{b.label}</span>
                    <span>
                      <span className="text-xs font-semibold uppercase tracking-wide text-muted">Say </span>
                      {b.say}
                    </span>
                    <span className="text-muted">
                      <span className="text-xs font-semibold uppercase tracking-wide">Show </span>
                      {b.show}
                    </span>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </Section>

      <Section id="kit-pitch" icon={<Lightbulb className="h-5 w-5" />} title="What to say" intro="How to explain ShootPortal in one line or thirty seconds, the facts you can lean on and honest answers to the questions people ask.">
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { id: "pitch-1", label: "One line", text: pitch.oneLiner },
            { id: "pitch-2", label: "Two sentences", text: pitch.short },
            { id: "pitch-3", label: "30 seconds", text: pitch.elevator },
          ].map((p) => (
            <div key={p.id} className="flex flex-col rounded-xl border border-border p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">{p.label}</p>
                <CopyButton id={p.id} text={p.text} copied={copied} onCopy={copy} />
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-heading">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-heading">Facts you can use</h3>
            <ul className="mt-2 space-y-2">
              {proof.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-heading">When people ask</h3>
            <div className="mt-2 divide-y divide-border rounded-xl border border-border">
              {objections.map((o) => (
                <details key={o.q} className="group px-4 py-3">
                  <summary className="cursor-pointer list-none text-sm font-medium text-heading marker:hidden">
                    <span className="mr-1 inline-block text-muted transition-transform group-open:rotate-90">›</span>
                    {o.q}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{o.a}</p>
                  <div className="mt-2">
                    <CopyButton id={`obj-${o.q}`} text={o.a} copied={copied} onCopy={copy} label="Copy answer" />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="kit-media" icon={<Play className="h-5 w-5" />} title="Videos, screenshots and logos" intro="Real product footage you can post, cut into your own videos or put in a presentation.">
        <div className="space-y-6">
          {KIT_MEDIA.map((g) => (
            <div key={g.group}>
              <h3 className="text-sm font-semibold text-heading">{g.group}</h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((m) => (
                  <figure key={m.src} className="overflow-hidden rounded-xl border border-border">
                    {m.kind === "video" ? (
                      <video src={m.src} poster={m.poster} controls preload="none" playsInline className="aspect-video w-full bg-slate-900 object-cover" />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element -- static asset preview
                      <img src={m.src} alt={m.title} loading="lazy" className={cn("aspect-video w-full object-contain", g.group === "Logos" ? (m.src.includes("white") ? "bg-slate-900 p-6" : "bg-subtle p-6") : "bg-subtle")} />
                    )}
                    <figcaption className="flex items-center justify-between gap-2 p-3">
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-heading">{m.title}</span>
                        <span className="block truncate text-xs text-muted">{m.note}</span>
                      </span>
                      <a href={m.src} download className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-accent-subtle" aria-label={`Download ${m.title}`}>
                        <Download className="h-4 w-4" aria-hidden />
                        {m.src.split(".").pop()?.toUpperCase()}
                      </a>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
          <p className="text-xs text-muted">Screenshots are .webp. Most apps open them; if yours doesn&apos;t, take a screenshot of the preview or ask us for a PNG.</p>
        </div>
      </Section>

      <Section id="kit-plan" icon={<QrCode className="h-5 w-5" />} title="Your 30-day plan" intro={`A simple plan that turns one post into steady clicks. ${doneCount} of ${totalTasks} done (saved in this browser).`}>
        <div className="mb-4 h-2 overflow-hidden rounded-full bg-subtle" aria-hidden>
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${totalTasks ? (doneCount / totalTasks) * 100 : 0}%` }} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {calendar.map((w) => (
            <div key={w.week} className="rounded-xl border border-border p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">{w.week}</p>
              <p className="text-sm font-semibold text-heading">{w.focus}</p>
              <ul className="mt-3 space-y-2">
                {w.tasks.map((t, i) => {
                  const k = `${w.week}-${i}`;
                  return (
                    <li key={k}>
                      <label className="flex cursor-pointer gap-2 text-sm leading-snug">
                        <input type="checkbox" checked={!!done[k]} onChange={() => toggle(k)} className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600" />
                        <span className={cn(done[k] ? "text-muted line-through" : "text-foreground")}>{t}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="kit-rules" icon={<ShieldCheck className="h-5 w-5" />} title="Guidelines" intro="A few rules that keep your audience's trust and keep your commissions safe.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <p className="text-sm font-semibold text-emerald-800">Do</p>
            <ul className="mt-2 space-y-2">
              {KIT_GUIDELINES.do.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50/40 p-4">
            <p className="text-sm font-semibold text-red-800">Don&apos;t</p>
            <ul className="mt-2 space-y-2">
              {KIT_GUIDELINES.dont.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-foreground">
                  <span className="mt-0.5 h-4 w-4 shrink-0 text-center font-bold leading-4 text-red-600" aria-hidden>
                    ×
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <div className="flex flex-col items-start gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-950">Want a post written for your audience?</p>
          <p className="text-sm text-indigo-900">Tell us who follows you and we&apos;ll write it, design a graphic or record a short demo with you.</p>
        </div>
        <a
          href={`mailto:${helpEmail}?subject=${encodeURIComponent("Partner kit: help with a post")}`}
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:opacity-90"
        >
          <Mail className="h-4 w-4" aria-hidden />
          Ask for a custom post
        </a>
      </div>
    </div>
  );
}

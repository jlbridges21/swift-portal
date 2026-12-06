"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import QRCode from "qrcode";
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  Film,
  Image as ImageIcon,
  Lightbulb,
  Mail,
  MessageSquareQuote,
  Play,
  QrCode,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import { PartnerKitGraphics } from "@/components/partner/partner-kit-graphics";
import {
  KIT_CHANNEL_LABELS,
  KIT_DISCLOSURE_LABELS,
  KIT_GUIDELINES,
  KIT_LOGOS,
  KIT_SCREEN_KINDS,
  KIT_SCREENS,
  KIT_VIDEO_PROMPTS,
  KIT_VIDEO_TIPS,
  KIT_VIDEOS,
  kitCalendar,
  kitObjections,
  kitPitch,
  kitPosts,
  kitProofPoints,
  kitScreenSrc,
  kitScripts,
  kitShareLink,
  kitVideoSteps,
  renderKitText,
  type KitChannel,
  type KitDisclosure,
  type KitPost,
  type KitScreenKind,
  type KitVoice,
  type PartnerKitContext,
} from "@/lib/partner-kit-content";
import { matchesQuery, postSearchText } from "@/lib/partner-kit-search";

/* ---------------------------------------------------------------- small parts */

function useCopy(): [string | null, (key: string, text: string) => void] {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = useCallback((key: string, text: string) => {
    void navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(key);
        window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
      })
      .catch(() => {});
  }, []);
  return [copied, copy];
}

function CopyButton({ id, text, copied, onCopy, label = "Copy", primary = false, size = "md" }: { id: string; text: string; copied: string | null; onCopy: (k: string, t: string) => void; label?: string; primary?: boolean; size?: "sm" | "md" }) {
  const done = copied === id;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onCopy(id, text);
      }}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-lg font-medium transition-colors",
        size === "sm" ? "min-h-8 px-2.5 text-xs" : "min-h-9 px-3 text-sm",
        primary ? "bg-accent text-white hover:opacity-90" : "border border-border bg-card text-heading hover:bg-accent-subtle",
        done && "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50"
      )}
    >
      {done ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      {done ? "Copied" : label}
    </button>
  );
}

function Section({ id, icon, title, intro, action, children }: { id: string; icon: ReactNode; title: string; intro?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-subtle text-accent" aria-hidden>
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-heading">{title}</h2>
          {intro ? <p className="mt-0.5 text-sm leading-relaxed text-muted">{intro}</p> : null}
        </div>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap rounded-lg bg-subtle p-0.5">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn("min-h-8 rounded-md px-3 text-sm font-medium transition-colors", value === o.id ? "bg-card text-heading shadow-sm" : "text-muted hover:text-heading")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const NAV = [
  { id: "kit-start", label: "Start here" },
  { id: "kit-graphics", label: "Share graphics" },
  { id: "kit-posts", label: "Posts" },
  { id: "kit-video", label: "Make a video" },
  { id: "kit-pitch", label: "What to say" },
  { id: "kit-media", label: "Videos and screenshots" },
  { id: "kit-plan", label: "30-day plan" },
  { id: "kit-rules", label: "Guidelines" },
];

/* ---------------------------------------------------------------- the kit */

/**
 * The partner marketing kit: personalized share graphics, searchable ready-made posts, a 4-step
 * video guide, talking points, downloadable media and a 30-day plan. `photoQuery` goes to the
 * photo API ("" for the signed-in partner, "partner=<id>" for the platform preview, null for the
 * sample with kit photos only). Deep links: #post-<id>, #graphic-<id>, #faq-<n>.
 */
export function PartnerMarketingKit({ ctx, photoQuery = "", helpEmail, preview = false, usesShootPortal = true }: { ctx: PartnerKitContext; photoQuery?: string | null; helpEmail: string; preview?: boolean; usesShootPortal?: boolean }) {
  const [copied, copy] = useCopy();
  const shareLink = kitShareLink(ctx);
  const posts = useMemo(() => kitPosts(ctx), [ctx]);
  const calendar = useMemo(() => kitCalendar(), []);
  const [qr, setQr] = useState<string | null>(null);
  const [voice, setVoice] = useState<KitVoice>(usesShootPortal ? "user" : "any");
  const [openPost, setOpenPost] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    QRCode.toDataURL(shareLink, { margin: 2, width: 1024, color: { dark: "#0B1124", light: "#FFFFFF" } })
      .then(setQr)
      .catch(() => setQr(null));
  }, [shareLink]);

  // Deep links from the app search: #post-<id>, #graphic-<id>, #faq-<n>.
  useEffect(() => {
    const onHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (!h) return;
      if (h.startsWith("post-")) {
        const id = h.slice(5);
        const post = posts.find((p) => p.id === id);
        if (post) {
          if (post.voice === "user") setVoice("user");
          setOpenPost(id);
          document.getElementById("kit-posts")?.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
      if (h.startsWith("faq-")) setOpenFaq(Number(h.slice(4)));
      const el = document.getElementById(h);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("ring-2", "ring-accent", "ring-offset-2");
        window.setTimeout(() => el.classList.remove("ring-2", "ring-accent", "ring-offset-2"), 2200);
      }
    };
    const t = window.setTimeout(onHash, 300);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", onHash);
    };
  }, [posts]);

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="overflow-hidden rounded-2xl bg-[#0B1124] p-5 text-white sm:p-7" style={{ backgroundImage: "radial-gradient(ellipse 60% 80% at 100% 0%, rgba(99,102,241,0.55), transparent 60%), radial-gradient(ellipse 50% 60% at 0% 100%, rgba(168,85,247,0.35), transparent 60%)" }}>
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">{preview ? `Preview: ${ctx.brandName}` : "Partner marketing kit"}</p>
            <h1 className="mt-1.5 text-2xl font-bold sm:text-3xl">Everything you need to share ShootPortal</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-indigo-100">
              Graphics, posts and a video guide, already filled in with your link{ctx.offerShort ? ` and your discount (${ctx.offerShort})` : ""}. You earn{" "}
              <strong className="text-white">{ctx.commissionPct}%</strong> of every payment from the businesses you refer, for as long as they stay subscribed.
            </p>
            <div className="mt-4 flex min-w-0 max-w-2xl flex-col gap-2 rounded-xl bg-white/10 p-2 sm:flex-row sm:items-center">
              <span className="px-2 text-xs font-semibold uppercase tracking-wide text-indigo-200">{ctx.landingUrl ? "Your page" : "Your link"}</span>
              <code className="min-w-0 flex-1 truncate px-2 text-sm">{shareLink}</code>
              <CopyButton id="hero-link" text={shareLink} copied={copied} onCopy={copy} label="Copy link" primary />
            </div>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 px-1 text-xs text-indigo-200">
              {ctx.landingUrl ? (
                <span>
                  Short link: <span className="font-mono text-indigo-100">{ctx.link.replace(/^https?:\/\//, "")}</span>{" "}
                  <button type="button" onClick={() => copy("hero-ref", ctx.link)} className="font-medium text-white underline underline-offset-2">
                    {copied === "hero-ref" ? "Copied" : "Copy"}
                  </button>
                </span>
              ) : null}
              {ctx.promoCode ? (
                <span>
                  Promo code: <span className="font-mono text-white">{ctx.promoCode}</span>
                </span>
              ) : null}
            </p>
          </div>
          {qr ? (
            <a href={qr} download={`shootportal-${ctx.referralCode}-qr.png`} className="flex items-center gap-3 self-start rounded-xl bg-white/10 p-2.5 pr-4 hover:bg-white/15 lg:self-end">
              {/* eslint-disable-next-line @next/next/no-img-element -- data URL */}
              <img src={qr} alt={`QR code for ${shareLink}`} className="h-20 w-20 rounded-lg bg-white" />
              <span className="max-w-[10rem] text-sm">
                <span className="block font-semibold">Download QR code</span>
                <span className="text-xs text-indigo-200">For flyers, business cards and slides</span>
              </span>
            </a>
          ) : null}
        </div>
      </div>

      {/* In-page nav */}
      <nav aria-label="Kit sections" className="sticky top-0 z-10 -mx-1 flex gap-1 overflow-x-auto bg-background/95 px-1 py-2 backdrop-blur [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className="shrink-0 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted hover:text-heading">
            {n.label}
          </a>
        ))}
      </nav>

      <Section id="kit-start" icon={<Sparkles className="h-5 w-5" />} title="Start here: your first share in 5 minutes" intro="Partners who share in their first week are the ones who get their first referral.">
        <ol className="grid gap-3 md:grid-cols-3">
          {[
            { n: 1, t: "Put your link where people already look", d: "Your Instagram bio, your website footer and your email signature. Set it once, it works forever." },
            { n: 2, t: "Start one conversation", d: "Ask \"how are you delivering to agents?\" in a group you're in, reply to answers, and share your link when people ask." },
            { n: 3, t: "Answer one question", d: "Next time someone asks \"how do you deliver photos?\", paste the reply post below." },
          ].map((s) => (
            <li key={s.n} className="rounded-xl border border-border bg-subtle/40 p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white">{s.n}</span>
              <p className="mt-2 text-sm font-semibold text-heading">{s.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            { id: "sig", label: "Email signature line", text: `I deliver and get paid with ShootPortal. Try it free: ${ctx.link}` },
            { id: "bio", label: "Bio line", text: `📸 Run your photo business on ShootPortal${ctx.offerShort ? ` (${ctx.offerShort})` : ""} 👇` },
          ].map((l) => (
            <div key={l.id} className="flex min-w-0 items-center gap-3 rounded-xl border border-border px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">{l.label}</p>
                <p className="mt-0.5 truncate text-sm text-heading" title={l.text}>
                  {l.text}
                </p>
              </div>
              <CopyButton id={l.id} text={l.text} copied={copied} onCopy={copy} size="sm" />
            </div>
          ))}
        </div>
      </Section>

      <Section id="kit-graphics" icon={<ImageIcon className="h-5 w-5" />} title="Share graphics, made with your photos" intro="9 designs in 3 sizes, drawn over your own work in your brand color. Change the photo, pick a color, edit every word, then download.">
        <PartnerKitGraphics ctx={ctx} photoQuery={photoQuery} />
      </Section>

      <PostsSection ctx={ctx} posts={posts} voice={voice} setVoice={setVoice} openPost={openPost} setOpenPost={setOpenPost} copied={copied} copy={copy} />

      <VideoSection ctx={ctx} copied={copied} copy={copy} />

      <PitchSection ctx={ctx} copied={copied} copy={copy} openFaq={openFaq} setOpenFaq={setOpenFaq} />

      <MediaSection />

      <Section
        id="kit-plan"
        icon={<QrCode className="h-5 w-5" />}
        title="Your 30-day plan"
        intro="A simple plan that turns one post into steady clicks. Progress is saved in this browser."
        action={
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {doneCount} of {totalTasks} done
          </span>
        }
      >
        <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-subtle" aria-hidden>
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${totalTasks ? (doneCount / totalTasks) * 100 : 0}%` }} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {calendar.map((w) => (
            <div key={w.week} className="rounded-xl border border-border p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">{w.week}</p>
              <p className="text-sm font-semibold text-heading">{w.focus}</p>
              <ul className="mt-3 space-y-2.5">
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
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden />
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
        <a href={`mailto:${helpEmail}?subject=${encodeURIComponent("Partner kit: help with a post")}`} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:opacity-90">
          <Mail className="h-4 w-4" aria-hidden />
          Ask for a custom post
        </a>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- posts */

function useDraft(key: string): [string | null, (v: string | null) => void] {
  const [draft, setDraft] = useState<string | null>(null);
  useEffect(() => {
    try {
      setDraft(window.localStorage.getItem(key));
    } catch {
      /* storage blocked */
    }
  }, [key]);
  const save = (v: string | null) => {
    setDraft(v);
    try {
      if (v === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, v);
    } catch {
      /* storage blocked */
    }
  };
  return [draft, save];
}

function PostsSection({
  ctx,
  posts,
  voice,
  setVoice,
  openPost,
  setOpenPost,
  copied,
  copy,
}: {
  ctx: PartnerKitContext;
  posts: KitPost[];
  voice: KitVoice;
  setVoice: (v: KitVoice) => void;
  openPost: string | null;
  setOpenPost: (id: string | null) => void;
  copied: string | null;
  copy: (k: string, t: string) => void;
}) {
  const link = kitShareLink(ctx);
  const [query, setQuery] = useState("");
  const [channel, setChannel] = useState<KitChannel | "all">("all");
  const [disclosure, setDisclosure] = useState<KitDisclosure>("short");
  const byVoice = voice === "user" ? posts : posts.filter((p) => p.voice === "any");
  const searched = query.trim() ? byVoice.filter((p) => matchesQuery(postSearchText(p), query)) : byVoice;
  const shown = channel === "all" ? searched : searched.filter((p) => p.channel === channel);
  const channels = Array.from(new Set(searched.map((p) => p.channel)));
  const active = posts.find((p) => p.id === openPost) ?? null;

  return (
    <Section
      id="kit-posts"
      icon={<MessageSquareQuote className="h-5 w-5" />}
      title="Ready-made posts"
      intro="Written the way photographers talk to each other. Copy one as is, or open it to make it yours."
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search posts</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts: invoices, town pages, Instagram, video..."
            className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-heading placeholder:text-muted"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <Segmented
            label="I'm posting as"
            value={voice}
            onChange={setVoice}
            options={[
              { id: "user", label: "I use ShootPortal" },
              { id: "any", label: "I recommend it" },
            ]}
          />
          <label className="inline-flex items-center gap-1.5 text-xs text-muted">
            Disclosure
            <select value={disclosure} onChange={(e) => setDisclosure(e.target.value as KitDisclosure)} className="h-8 rounded-md border border-border bg-card px-2 text-xs text-heading">
              {(Object.keys(KIT_DISCLOSURE_LABELS) as KitDisclosure[]).map((d) => (
                <option key={d} value={d}>
                  {KIT_DISCLOSURE_LABELS[d]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div role="tablist" aria-label="Channel" className="mt-3 flex flex-wrap gap-1">
        {(["all", ...channels] as const).map((c) => {
          const count = c === "all" ? searched.length : searched.filter((p) => p.channel === c).length;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={channel === c}
              onClick={() => setChannel(c)}
              className={cn("min-h-8 rounded-full px-3 text-xs font-medium", channel === c ? "bg-slate-900 text-white" : "bg-subtle text-muted hover:text-heading")}
            >
              {c === "all" ? "All" : KIT_CHANNEL_LABELS[c]} <span className="opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      {shown.length ? (
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((p) => (
            <PostTile key={p.id} post={p} link={link} disclosure={disclosure} storeKey={`sp-kit-post:${ctx.referralCode}:${p.id}`} copied={copied} onCopy={copy} onOpen={() => setOpenPost(p.id)} />
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
          No posts match &ldquo;{query}&rdquo;.{" "}
          <button type="button" onClick={() => setQuery("")} className="font-medium text-accent hover:underline">
            Clear search
          </button>
        </p>
      )}

      {active ? <PostModal post={active} link={link} disclosure={disclosure} storeKey={`sp-kit-post:${ctx.referralCode}:${active.id}`} copied={copied} onCopy={copy} onClose={() => setOpenPost(null)} /> : null}
    </Section>
  );
}

function PostTile({ post, link, disclosure, storeKey, copied, onCopy, onOpen }: { post: KitPost; link: string; disclosure: KitDisclosure; storeKey: string; copied: string | null; onCopy: (k: string, t: string) => void; onOpen: () => void }) {
  const [draft] = useDraft(storeKey);
  const text = draft ?? post.text;
  const copyText = post.subject ? `Subject: ${post.subject}\n\n${renderKitText(text, link, disclosure)}` : renderKitText(text, link, disclosure);
  return (
    <article id={`post-${post.id}`} className="group flex min-w-0 scroll-mt-28 flex-col rounded-xl border border-border bg-card transition-shadow hover:shadow-md">
      <button type="button" onClick={onOpen} className="flex-1 px-4 pb-2 pt-3.5 text-left" aria-label={`Open ${post.title}`}>
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-accent">
          {KIT_CHANNEL_LABELS[post.channel]}
          {draft !== null ? <span className="rounded bg-amber-50 px-1.5 py-px text-[10px] normal-case tracking-normal text-amber-700">Edited</span> : null}
        </p>
        <h3 className="mt-0.5 text-sm font-semibold leading-snug text-heading">{post.title}</h3>
        <p className="mt-1.5 line-clamp-3 break-words text-sm leading-relaxed text-muted">{text.replaceAll("{link}", "your link").replace(/\s*\n+\s*/g, " ")}</p>
      </button>
      <div className="flex items-center gap-2 border-t border-border px-4 py-2.5">
        <div className="flex min-w-0 flex-1 gap-1 overflow-hidden">
          {post.features.slice(0, 2).map((f) => (
            <span key={f} className="truncate rounded-full bg-subtle px-2 py-0.5 text-[11px] font-medium text-muted">
              {f}
            </span>
          ))}
        </div>
        <button type="button" onClick={onOpen} className="min-h-8 shrink-0 rounded-lg px-2.5 text-xs font-medium text-heading hover:bg-subtle">
          Open
        </button>
        <CopyButton id={post.id} text={copyText} copied={copied} onCopy={onCopy} primary size="sm" />
      </div>
    </article>
  );
}

function PostModal({ post, link, disclosure, storeKey, copied, onCopy, onClose }: { post: KitPost; link: string; disclosure: KitDisclosure; storeKey: string; copied: string | null; onCopy: (k: string, t: string) => void; onClose: () => void }) {
  const [draft, save] = useDraft(storeKey);
  const text = draft ?? post.text;
  const shownText = text.replaceAll("{link}", link);
  const finalText = renderKitText(text, link, disclosure);
  const copyText = post.subject ? `Subject: ${post.subject}\n\n${finalText}` : finalText;
  const comment = post.comment ? renderKitText(post.comment, link, disclosure) : null;
  const hasBrackets = /\[[^\]]+\]/.test(text);
  return (
    <Modal
      open
      onClose={onClose}
      title={post.title}
      className="sm:max-w-2xl"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          {draft !== null ? (
            <button type="button" onClick={() => save(null)} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted hover:text-heading">
              <RotateCcw className="h-4 w-4" aria-hidden />
              Reset to original
            </button>
          ) : (
            <span className="text-xs text-muted">Edits are saved in this browser.</span>
          )}
          <CopyButton id={`${post.id}-modal`} text={copyText} copied={copied} onCopy={onCopy} label="Copy post" primary />
        </div>
      }
    >
      <div className="space-y-3 pb-2">
        <p className="text-sm text-muted">
          <span className="font-medium text-accent">{KIT_CHANNEL_LABELS[post.channel]}.</span> {post.when}
        </p>
        {post.subject ? (
          <p className="rounded-lg bg-subtle/60 px-3 py-2 text-sm">
            <span className="text-muted">Subject: </span>
            <span className="font-medium text-heading">{post.subject}</span>
          </p>
        ) : null}
        <textarea
          value={shownText}
          onChange={(e) => save(e.target.value.replaceAll(link, "{link}"))}
          rows={Math.min(18, Math.max(6, Math.ceil(shownText.length / 70) + shownText.split("\n").length))}
          aria-label="Post text"
          className="w-full resize-y rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
        />
        {hasBrackets ? <p className="text-xs font-medium text-amber-700">Fill in the [brackets] before you post.</p> : null}
        {comment ? (
          <div className="rounded-xl border border-border bg-subtle/50 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Then post this as the first comment</p>
              <CopyButton id={`${post.id}-comment`} text={comment} copied={copied} onCopy={onCopy} label="Copy comment" size="sm" />
            </div>
            <p className="mt-1.5 whitespace-pre-wrap text-sm text-heading">{comment}</p>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-1">
          {post.features.map((f) => (
            <span key={f} className="rounded-full bg-subtle px-2 py-0.5 text-[11px] font-medium text-muted">
              {f}
            </span>
          ))}
        </div>
      </div>
    </Modal>
  );
}

/* ---------------------------------------------------------------- make a video */

function VideoSection({ ctx, copied, copy }: { ctx: PartnerKitContext; copied: string | null; copy: (k: string, t: string) => void }) {
  const steps = kitVideoSteps(ctx);
  const scripts = kitScripts(ctx);
  const [script, setScript] = useState(scripts[0]?.id ?? "");
  const current = scripts.find((s) => s.id === script) ?? scripts[0];
  return (
    <Section
      id="kit-video"
      icon={<Film className="h-5 w-5" />}
      title="Make a 30-second video"
      intro="No script, no editing skills. Film it on your phone, talk about your own experience, and post it as a Reel, TikTok or Short."
    >
      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="relative flex flex-col rounded-xl border border-border bg-subtle/40 p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">{s.n}</span>
              <span className="rounded-full bg-card px-2 py-0.5 text-[11px] font-semibold text-muted ring-1 ring-border">{s.seconds}</span>
            </div>
            <p className="mt-3 text-base font-semibold text-heading">{s.title}</p>
            <p className="mt-1 text-sm font-medium leading-snug text-heading">{s.say}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              <span className="font-semibold uppercase tracking-wide">Show </span>
              {s.show}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border p-4">
          <p className="text-sm font-semibold text-heading">For step 3, answer one of these</p>
          <p className="text-xs text-muted">Pick the one you have a real answer to. That&apos;s your video.</p>
          <ul className="mt-3 space-y-1.5">
            {KIT_VIDEO_PROMPTS.map((q) => (
              <li key={q} className="flex items-start gap-2 rounded-lg bg-subtle/50 px-3 py-2 text-sm text-heading">
                <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                {q}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border p-4">
          <p className="text-sm font-semibold text-heading">Before you hit record</p>
          <ul className="mt-3 space-y-2">
            {KIT_VIDEO_TIPS.map((t) => (
              <li key={t} className="flex gap-2 text-sm text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">
            No footage of your own yet? Use our{" "}
            <a href="#kit-media" className="font-medium text-accent hover:underline">
              product videos
            </a>{" "}
            for step 2.
          </p>
        </div>
      </div>

      {current ? (
        <details className="group mt-4 rounded-xl border border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-heading [&::-webkit-details-marker]:hidden">
            Prefer a word-for-word script?
            <ChevronDown className="h-4 w-4 text-muted transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="border-t border-border px-4 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Segmented label="Script" value={script} onChange={setScript} options={scripts.map((s) => ({ id: s.id, label: s.title }))} />
              <CopyButton id={`script-${current.id}`} text={current.beats.map((b) => `${b.label}\nSay: ${b.say}\nShow: ${b.show}`).join("\n\n")} copied={copied} onCopy={copy} label="Copy script" size="sm" />
            </div>
            <p className="mt-2 text-xs text-muted">
              {current.length}. {current.when}
            </p>
            <ol className="mt-3 grid gap-2 md:grid-cols-2">
              {current.beats.map((b) => (
                <li key={b.label} className="rounded-lg bg-subtle/50 px-3 py-2.5 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">{b.label}</p>
                  <p className="mt-0.5 font-medium text-heading">{b.say}</p>
                  <p className="mt-0.5 text-xs text-muted">Show: {b.show}</p>
                </li>
              ))}
            </ol>
          </div>
        </details>
      ) : null}
    </Section>
  );
}

/* ---------------------------------------------------------------- what to say */

function PitchSection({ ctx, copied, copy, openFaq, setOpenFaq }: { ctx: PartnerKitContext; copied: string | null; copy: (k: string, t: string) => void; openFaq: number | null; setOpenFaq: (n: number | null) => void }) {
  const pitch = kitPitch(ctx);
  const proof = kitProofPoints(ctx);
  const objections = kitObjections(ctx);
  const [length, setLength] = useState<"oneLiner" | "short" | "elevator">("short");
  return (
    <Section id="kit-pitch" icon={<Lightbulb className="h-5 w-5" />} title="What to say" intro="How to explain ShootPortal, the facts you can lean on, and honest answers when people ask.">
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="flex flex-col rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-heading">Explain it in</p>
            <Segmented
              label="Pitch length"
              value={length}
              onChange={setLength}
              options={[
                { id: "oneLiner", label: "1 line" },
                { id: "short", label: "2 sentences" },
                { id: "elevator", label: "30 seconds" },
              ]}
            />
          </div>
          <p className="mt-3 flex-1 whitespace-pre-line text-[15px] leading-relaxed text-heading">{pitch[length]}</p>
          <div className="mt-3">
            <CopyButton id={`pitch-${length}`} text={pitch[length]} copied={copied} onCopy={copy} />
          </div>
        </div>
        <div className="lg:col-span-3">
          <p className="text-sm font-semibold text-heading">Facts you can use</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {proof.map((f) => (
              <li key={f} className="flex gap-2 rounded-lg border border-border px-3 py-2.5 text-sm leading-snug text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-heading">When people ask</p>
      <div className="mt-2 grid gap-2 md:grid-cols-2">
        {objections.map((o, i) => {
          const open = openFaq === i;
          return (
            <div key={o.q} id={`faq-${i}`} className="scroll-mt-28 rounded-xl border border-border">
              <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)} className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium text-heading">
                {o.q}
                <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted transition-transform", open && "rotate-180")} aria-hidden />
              </button>
              {open ? (
                <div className="border-t border-border px-4 py-3">
                  <p className="text-sm leading-relaxed text-muted">{o.a}</p>
                  <div className="mt-2">
                    <CopyButton id={`faq-copy-${i}`} text={o.a} copied={copied} onCopy={copy} label="Copy answer" size="sm" />
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- media */

function DownloadLink({ href, label, filename }: { href: string; label: string; filename?: string }) {
  return (
    <a href={href} download={filename ?? true} className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-medium text-heading hover:bg-accent-subtle">
      <Download className="h-4 w-4" aria-hidden />
      {label}
    </a>
  );
}

function MediaSection() {
  const [kind, setKind] = useState<KitScreenKind>("both");
  const kindMeta = KIT_SCREEN_KINDS.find((k) => k.id === kind)!;
  return (
    <Section id="kit-media" icon={<Play className="h-5 w-5" />} title="Videos, screenshots and logos" intro="Real product footage and screens (from our demo account) you can post, cut into your own videos or put in a presentation.">
      <h3 className="text-sm font-semibold text-heading">Product videos</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {KIT_VIDEOS.map((v) => (
          <figure key={v.src} className="overflow-hidden rounded-xl border border-border">
            <video src={v.src} poster={v.poster} controls preload="none" playsInline className="aspect-video w-full bg-slate-900 object-cover" />
            <figcaption className="flex items-center justify-between gap-2 p-3">
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-heading">{v.title}</span>
                <span className="block truncate text-xs text-muted">{v.note}</span>
              </span>
              <DownloadLink href={v.src} label="MP4" />
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-heading">Screenshots</h3>
        <Segmented label="Screenshot type" value={kind} onChange={setKind} options={KIT_SCREEN_KINDS.map((k) => ({ id: k.id, label: k.label }))} />
      </div>
      <p className="mt-1 text-xs text-muted">{kindMeta.hint}. All screens use made-up demo data.</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {KIT_SCREENS.map((s) => (
          <figure key={s.id} className="overflow-hidden rounded-xl border border-border">
            <div className={cn("overflow-hidden bg-subtle", kind === "mobile" ? "aspect-video py-3" : "aspect-video")}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static thumbnail */}
              <img src={kitScreenSrc(kind, s.id, true)} alt={`${s.title} (${kindMeta.label})`} loading="lazy" className={cn("h-full w-full", kind === "mobile" ? "object-contain drop-shadow-md" : "object-cover")} />
            </div>
            <figcaption className="flex items-center justify-between gap-2 p-3">
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-heading">{s.title}</span>
                <span className="hidden truncate text-xs text-muted sm:block">{s.note}</span>
              </span>
              <DownloadLink href={kitScreenSrc(kind, s.id)} label="JPG" filename={`shootportal-${s.id}-${kind}.jpg`} />
            </figcaption>
          </figure>
        ))}
      </div>

      <h3 className="mt-8 text-sm font-semibold text-heading">Logos</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        {KIT_LOGOS.map((l) => (
          <figure key={l.src} className="overflow-hidden rounded-xl border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element -- static asset */}
            <img src={l.src} alt={l.title} loading="lazy" className={cn("h-28 w-full object-contain p-6", l.dark ? "bg-slate-900" : "bg-subtle")} />
            <figcaption className="flex items-center justify-between gap-2 p-3">
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-heading">{l.title}</span>
                <span className="block truncate text-xs text-muted">{l.note}</span>
              </span>
              <DownloadLink href={l.src} label="PNG" />
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, ChevronRight, CircleHelp, GraduationCap, Mail, MessageSquarePlus, Play } from "lucide-react";
import { academyLessonByKey, formatDuration, type AcademyLesson } from "@/lib/academy/catalog";
import { useAcademy } from "@/components/academy/academy-progress";
import { usePageLessons } from "@/components/academy/use-page-lessons";
import { LessonModal } from "@/components/academy/lesson-modal";
import { LessonThumb } from "@/components/academy/lesson-thumb";
import { HelpMessageComposer, type ComposerDraft } from "@/components/academy/help-message-composer";
import type { SupportMessageKind } from "@/lib/support-inbox.shared";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

/** Below this width the header's ? button isn't near the screen edge, so a dropdown would clip. */
const SHEET_QUERY = "(max-width: 767px)";

/**
 * Top-bar help button. Leads with the lesson for the page on screen, then the Academy with
 * course progress, then support: "Send us a message" opens a composer in the same popover
 * (lands in /platform/inbox), with plain email as the fallback.
 *
 * Phones (and the installed PWA at phone width) get a bottom sheet instead of the dropdown: the ?
 * sits mid-header there, so a right-aligned 360px panel ran off the left edge. The sheet is full
 * width, thumb-reachable, clears the home indicator, and rides above the keyboard in the composer.
 */
export function HelpMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState<AcademyLesson | null>(null);
  const [view, setView] = useState<"menu" | "compose">("menu");
  const [draft, setDraft] = useState<ComposerDraft>({ kind: "feature", body: "", attachments: [] });
  const [sent, setSent] = useState<SupportMessageKind | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const asSheet = useMediaQuery(SHEET_QUERY);
  const page = usePageLessons();
  const a = useAcademy();
  const primary = page.primary ? academyLessonByKey(page.primary) : null;
  const related = page.related.map((k) => academyLessonByKey(k)).filter((l): l is AcademyLesson => Boolean(l)).slice(0, 2);

  useEffect(() => setOpen(false), [pathname]);
  // After a message is sent, the next open starts fresh. An unsent draft is kept (and reopens in the composer).
  const hasDraft = draft.body.trim().length > 0 || draft.attachments.length > 0;
  useEffect(() => {
    if (open) return;
    if (sent) setSent(null);
    if (sent || !hasDraft) setView("menu");
  }, [open, sent, hasDraft]);
  useEffect(() => {
    // The sheet handles its own backdrop tap and Escape (and is portaled outside rootRef).
    if (!open || asSheet) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, asSheet]);

  function play(lesson: AcademyLesson) {
    setOpen(false);
    setPlaying(lesson);
  }

  const item = cn(
    "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm text-foreground hover:bg-subtle hover:text-heading",
    asSheet ? "min-h-12 active:bg-subtle" : "min-h-10"
  );
  const sectionLabel = "px-2.5 pb-1 pt-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-muted";
  const divider = <div className="mx-1 my-1.5 border-t border-border" />;

  const composer = (
    <HelpMessageComposer
      draft={draft}
      onDraftChange={setDraft}
      sent={sent}
      onSent={(k) => {
        setSent(k);
        setDraft((d) => {
          for (const f of d.attachments) if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
          return { ...d, body: "", attachments: [] };
        });
      }}
      onBack={() => {
        if (sent) setSent(null);
        setView("menu");
      }}
      onClose={() => setOpen(false)}
      pagePath={pathname}
    />
  );

  const menu = (
    <>
      {primary ? (
        <>
          <p className={cn(sectionLabel, "pt-2")}>On this page</p>
          <button
            type="button"
            role="menuitem"
            onClick={() => play(primary)}
            className="flex w-full items-center gap-3 rounded-xl bg-accent-subtle p-2 text-left hover:ring-1 hover:ring-accent/30 active:ring-1 active:ring-accent/30"
          >
            <LessonThumb
              lesson={primary}
              status={a.status(primary.key)}
              percent={a.lessons[primary.key]?.percent ?? 0}
              size="sm"
              className={cn("shrink-0", asSheet ? "w-32" : "w-28")}
              durationLabel={formatDuration(primary.durationSeconds)}
            />
            <span className="min-w-0">
              <span className="block text-sm font-bold leading-snug text-heading">{primary.title}</span>
              <span className="mt-0.5 block text-xs text-muted">Watch the short lesson for this page</span>
            </span>
          </button>
          {related.map((l) => (
            <button key={l.key} type="button" role="menuitem" onClick={() => play(l)} className={item}>
              <Play className="h-4 w-4 shrink-0 text-muted" aria-hidden />
              <span className="min-w-0 flex-1 truncate">{l.title}</span>
              <span className="text-xs text-muted tabular-nums">{formatDuration(l.durationSeconds)}</span>
            </button>
          ))}
          {divider}
        </>
      ) : null}
      <p className={sectionLabel}>Learn</p>
      <Link href="/admin/academy" role="menuitem" onClick={() => setOpen(false)} className={cn(item, "items-start")}>
        {a.certified ? (
          <Award className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
        ) : (
          <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-heading">ShootPortal Academy</span>
          <span className="block text-xs text-muted">
            {a.certified ? "Certified · all lessons complete" : `${a.completed} of ${a.total} lessons · ${a.percent}%`}
          </span>
          <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-border/70">
            <span className="block h-full rounded-full bg-emerald-500" style={{ width: `${a.percent}%` }} />
          </span>
        </span>
        {asSheet ? <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden /> : null}
      </Link>
      {a.next && a.next.key !== primary?.key ? (
        <button type="button" role="menuitem" onClick={() => play(a.next!)} className={item}>
          <Play className="h-4 w-4 shrink-0 text-muted" aria-hidden />
          <span className="min-w-0 flex-1 truncate">
            Next lesson: <span className="font-medium text-heading">{a.next.title}</span>
          </span>
        </button>
      ) : null}
      {divider}
      <p className={sectionLabel}>Contact us</p>
      <button type="button" role="menuitem" onClick={() => setView("compose")} className={cn(item, "group")}>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-accent">
          <MessageSquarePlus className="h-4 w-4" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-heading">Send us a message</span>
          <span className="block text-xs text-muted">{hasDraft ? "Finish your draft" : "Ideas, problems or questions"}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden />
      </button>
      <a href="mailto:support@shootportal.app" role="menuitem" className={item}>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center">
          <Mail className="h-4 w-4 text-muted" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          Email support
          <span className="block truncate text-xs text-muted">support@shootportal.app</span>
        </span>
      </a>
    </>
  );

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup={asSheet ? "dialog" : "menu"}
        aria-expanded={open}
        aria-label="Help and tutorials"
        title="Help and tutorials"
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-lg text-heading transition-colors hover:bg-subtle",
          open && "bg-accent-subtle text-accent"
        )}
      >
        <CircleHelp className="h-5 w-5" aria-hidden />
      </button>

      {asSheet ? (
        <BottomSheet
          open={open}
          onClose={() => setOpen(false)}
          title="Help & tutorials"
          surfaceFrom={rootRef.current}
          followKeyboard={view === "compose"}
        >
          <div className="-mx-2" role={view === "menu" ? "menu" : undefined}>
            {view === "compose" ? composer : menu}
          </div>
        </BottomSheet>
      ) : open ? (
        <div
          role={view === "menu" ? "menu" : "dialog"}
          aria-label={view === "menu" ? undefined : "Send us a message"}
          className="absolute right-0 top-full z-[80] mt-2 w-[min(360px,calc(100vw-24px))] rounded-2xl border border-border bg-card p-2 shadow-xl"
        >
          {view === "compose" ? composer : menu}
        </div>
      ) : null}
      {playing ? <LessonModal lesson={playing} onClose={() => setPlaying(null)} /> : null}
    </div>
  );
}

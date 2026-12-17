"use client";

import { useEffect, useState } from "react";

/**
 * Live countdown to a scheduled article's publish moment. At zero it reloads the page (the
 * article replaces this page within a few minutes of going live), then keeps checking each minute.
 */
export function ComingSoonCountdown({ publishAt }: { publishAt: number }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const left = now === null ? null : Math.max(0, publishAt - now);

  useEffect(() => {
    if (left !== 0) return;
    const t = window.setTimeout(() => window.location.reload(), 60_000);
    return () => window.clearTimeout(t);
  }, [left]);

  if (left === 0) {
    return (
      <p className="text-sm font-semibold text-[#4F46E5]" role="status">
        Publishing now. This page will refresh on its own in a minute.
      </p>
    );
  }

  const s = left === null ? 0 : Math.floor(left / 1000);
  const parts = [
    { label: "days", value: Math.floor(s / 86_400) },
    { label: "hours", value: Math.floor((s % 86_400) / 3600) },
    { label: "minutes", value: Math.floor((s % 3600) / 60) },
    { label: "seconds", value: s % 60 },
  ];

  return (
    <div className="flex gap-2.5 sm:gap-3" aria-label="Time until this article is published">
      {parts.map((p) => (
        <div
          key={p.label}
          className="flex min-w-[4.25rem] flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white px-3 py-3 shadow-[0_18px_40px_-30px_rgba(79,70,229,0.6)] sm:min-w-[5rem]"
        >
          <span className="font-mono text-2xl font-semibold tabular-nums text-[#0F172A] sm:text-3xl" suppressHydrationWarning>
            {left === null ? "--" : String(p.value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#64748B]">{p.label}</span>
        </div>
      ))}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Shows a real email's HTML exactly as built for the inbox: isolated in an iframe (no
 * portal CSS leaks in), scripts disabled, links open in a new tab, height fits content.
 */
export function EmailHtmlFrame({
  html,
  title = "Email preview",
  className,
}: {
  html: string;
  title?: string;
  className?: string;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);

  // Open links outside the frame, like a mail client.
  const doc = html.includes("<head>")
    ? html.replace("<head>", '<head><base target="_blank">')
    : `<base target="_blank">${html}`;

  const measure = useCallback(() => {
    const body = ref.current?.contentDocument?.body;
    if (!body) return;
    // body, not documentElement: the latter is never shorter than the frame, so it could only grow.
    const next = Math.ceil(body.scrollHeight);
    if (next > 0) setHeight(next);
  }, []);

  // React attaches onLoad before the iframe is inserted, so a fast srcDoc load is never missed.
  const onLoad = useCallback(() => {
    measure();
    // Logos and fonts load after the document; re-measure as they land.
    const imgs = Array.from(ref.current?.contentDocument?.images ?? []);
    imgs.forEach((img) => img.addEventListener("load", measure, { once: true }));
  }, [measure]);

  useEffect(() => {
    if (ref.current?.contentDocument?.readyState === "complete") onLoad();
  }, [doc, onLoad]);

  return (
    <iframe
      ref={ref}
      title={title}
      srcDoc={doc}
      onLoad={onLoad}
      // allow-same-origin (no scripts) so the parent can read the height.
      sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      className={cn("block w-full rounded-xl border border-border bg-[#F1F5F9]", className)}
      style={{ height }}
    />
  );
}

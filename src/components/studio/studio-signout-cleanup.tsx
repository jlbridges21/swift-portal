"use client";

import { useEffect } from "react";
import { STUDIO_SIGNED_OUT_COOKIE } from "@/lib/studio/signout-marker";

/**
 * After a sign-out, remove Studio's offline copies (pages and static code kept by the
 * opt-in worker) and unregister that worker, so the next person on this browser can't
 * open the previous person's Studio pages offline. Studio's working files (OPFS) are
 * left alone: they may hold edits not yet synced.
 */
export function StudioSignOutCleanup() {
  useEffect(() => {
    if (!document.cookie.split("; ").some((c) => c === `${STUDIO_SIGNED_OUT_COOKIE}=1`)) return;
    document.cookie = `${STUDIO_SIGNED_OUT_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
    void (async () => {
      try {
        if ("caches" in window) {
          for (const name of await caches.keys()) if (name.startsWith("sp-studio-")) await caches.delete(name);
        }
        if ("serviceWorker" in navigator) {
          for (const reg of await navigator.serviceWorker.getRegistrations()) {
            const script = reg.active?.scriptURL ?? reg.waiting?.scriptURL ?? reg.installing?.scriptURL ?? "";
            if (script.endsWith("/studio-sw.js")) await reg.unregister();
          }
        }
      } catch {
        /* best effort */
      }
    })();
  }, []);
  return null;
}

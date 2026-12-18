"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";

/**
 * Cloudflare Turnstile, explicit render, "interaction-only" appearance: most people never see it;
 * it only shows a checkbox/challenge when Cloudflare isn't sure. Tokens are single-use and live
 * 5 minutes ("refresh-expired: auto" renews them); call reset() after every submission that
 * didn't create the account so the next try gets a fresh token.
 */

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
  getResponse: (id?: string) => string | undefined;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
    __spTurnstileLoad?: Promise<TurnstileApi>;
  }
}

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (window.__spTurnstileLoad) return window.__spTurnstileLoad;
  window.__spTurnstileLoad = new Promise<TurnstileApi>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile missing")));
    s.onerror = () => {
      window.__spTurnstileLoad = undefined;
      reject(new Error("turnstile script failed"));
    };
    document.head.appendChild(s);
  });
  return window.__spTurnstileLoad;
}

export type TurnstileHandle = {
  /** Current token, waiting up to `timeoutMs` for the check to finish. null = unavailable. */
  getToken: (timeoutMs?: number) => Promise<string | null>;
  reset: () => void;
  /** Why the widget couldn't produce a token (script blocked, widget error), if it couldn't. */
  failure: () => string | null;
};

export const TurnstileWidget = forwardRef<TurnstileHandle, { siteKey: string; action: string; className?: string }>(
  function TurnstileWidget({ siteKey, action, className }, ref) {
    const elRef = useRef<HTMLDivElement>(null);
    const widgetId = useRef<string | null>(null);
    const token = useRef<string | null>(null);
    const failure = useRef<string | null>(null);
    const waiters = useRef<((t: string | null) => void)[]>([]);
    const [, force] = useState(0);

    const settle = useCallback((t: string | null) => {
      token.current = t;
      const w = waiters.current.splice(0);
      for (const fn of w) fn(t);
    }, []);

    useEffect(() => {
      let cancelled = false;
      loadTurnstile()
        .then((api) => {
          if (cancelled || !elRef.current) return;
          widgetId.current = api.render(elRef.current, {
            sitekey: siteKey,
            action,
            appearance: "interaction-only",
            "refresh-expired": "auto",
            callback: (t: string) => {
              failure.current = null;
              settle(t);
            },
            "expired-callback": () => {
              token.current = null;
            },
            "error-callback": (code: string) => {
              failure.current = `widget_error:${code ?? "unknown"}`;
              settle(null);
              force((n) => n + 1);
              // Let Turnstile retry on its own (it does for most errors); returning true marks it handled.
              return true;
            },
          });
        })
        .catch((err: Error) => {
          failure.current = err.message;
          settle(null);
          force((n) => n + 1);
        });
      return () => {
        cancelled = true;
        if (widgetId.current && window.turnstile) {
          try {
            window.turnstile.remove(widgetId.current);
          } catch {
            /* already gone */
          }
        }
        widgetId.current = null;
      };
    }, [siteKey, action, settle]);

    useImperativeHandle(
      ref,
      () => ({
        getToken(timeoutMs = 12_000) {
          if (token.current) return Promise.resolve(token.current);
          if (failure.current && !widgetId.current) return Promise.resolve(null);
          return new Promise<string | null>((resolve) => {
            const t = window.setTimeout(() => {
              waiters.current = waiters.current.filter((fn) => fn !== done);
              resolve(token.current);
            }, timeoutMs);
            const done = (v: string | null) => {
              window.clearTimeout(t);
              resolve(v);
            };
            waiters.current.push(done);
          });
        },
        reset() {
          token.current = null;
          failure.current = null;
          if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
        },
        failure: () => failure.current,
      }),
      []
    );

    return <div ref={elRef} className={className} />;
  }
);

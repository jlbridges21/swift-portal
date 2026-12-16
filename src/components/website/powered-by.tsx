import { cn } from "@/lib/utils";

/**
 * Platform credit for websites ShootPortal generates (Business Website, property websites).
 * Brand name as anchor text, new tab, nofollow (automatically inserted link). Inherits the
 * footer's text color so it reads on light and dark templates.
 *
 * Points straight at the canonical www host (no redirect hop). The UTM pair is what the first-party
 * collector stores on the session (src/lib/analytics/ingest.ts), so signups from customer sites show
 * up in attribution as channel "referral", utm_source "powered-by"; a bare ?ref= would be dropped.
 */
export function PoweredByShootPortal({ className }: { className?: string }) {
  return (
    <p className={cn("text-[11px] leading-5 tracking-[0.02em]", className)}>
      Powered by{" "}
      <a
        href="https://www.shootportal.app/?utm_source=powered-by&utm_medium=referral"
        target="_blank"
        rel="noopener nofollow"
        className="font-medium underline-offset-2 hover:underline"
      >
        ShootPortal
      </a>
    </p>
  );
}

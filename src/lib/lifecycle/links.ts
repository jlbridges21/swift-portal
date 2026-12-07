/**
 * Turns an email's link keys into URLs.
 *
 * - One-click actions (extend, reopen, reason:*, nps:*, keepPosted, stopEmails, keepAccount) go to
 *   `${site}/api/lifecycle/a?t=<token>`; the token carries the action (token.a) and value (token.v).
 * - Every other own-site link goes through the click tracker `${site}/api/lifecycle/c?t=<token>`
 *   with token.a = "click", token.v = the absolute own-site destination with UTM tags, and
 *   token.n / token.k = enrollment and step (clicks are only attributed when n is present).
 * - Links that leave the site (mailto:, a review site) are used as-is: the click route only
 *   redirects to our own site.
 * - preview: true returns plain destination URLs with no tokens.
 */
import { signLifecycleToken } from "@/lib/lifecycle/tokens";
import { getSiteUrl } from "@/lib/site-metadata";
import type { LifecycleContext } from "@/lib/lifecycle/context";
import type { LifecycleLinkKey } from "@/lib/lifecycle/types";

/** ShootPortal's review form on G2 (the "Leave a review" button in emails). */
export const G2_REVIEW_URL = "https://www.g2.com/products/shootportal/take_survey?source_type=user_profile";

const ACTION_KEYS = new Set(["extend", "reopen", "keepPosted", "stopEmails", "keepAccount"]);

/** The token action for a one-click link key, or null for an ordinary link. */
export function actionForLink(key: LifecycleLinkKey): { a: string; v?: string } | null {
  if (key.startsWith("reason:")) return { a: "reason", v: key.slice("reason:".length) };
  if (key.startsWith("nps:")) return { a: "nps", v: key.slice("nps:".length) };
  if (!ACTION_KEYS.has(key)) return null;
  // /api/lifecycle/a expects the link key itself (stopEmails, keepPosted, ...). The separate
  // List-Unsubscribe / footer token uses "stop" (see buildFooterLinks).
  return { a: key };
}

function siteUrl(): string {
  return getSiteUrl().replace(/\/$/, "");
}

function founderEmail(): string {
  return process.env.LIFECYCLE_FOUNDER_EMAIL?.trim() || "jackson@shootportal.app";
}

/** Destination as a site path (with query/hash), or an absolute URL for off-site links. */
function destinationPath(key: LifecycleLinkKey, ctx: LifecycleContext): string {
  switch (key) {
    case "dashboard":
      return "/admin";
    case "newProject":
      return "/admin/projects/new";
    case "branding":
      return "/admin/settings#settings-logo";
    case "bookingPage":
      return "/admin/settings#settings-booking";
    case "payments":
      return "/admin/settings#settings-payments";
    case "website":
      return "/admin/sites/business";
    case "seoVisibility":
      return "/admin/sites/seo";
    case "calendar":
      return "/admin/calendar";
    case "media":
      return "/admin/media";
    case "propertyWebsites":
      return "/admin/sites/property";
    case "photoEditor":
      return "/admin/photo-editor";
    case "team":
      return "/admin/settings#settings-team";
    case "billing":
      return "/billing";
    case "checkoutIntro":
      // The billing page applies the Subscribe & Save intro offer automatically while the account
      // qualifies; ?plan= preselects the interval (same shape the signup → billing redirect uses).
      return "/billing?plan=monthly";
    case "checkoutAnnual":
      return "/billing?plan=annual";
    case "checkoutComeback":
      return "/billing?offer=comeback";
    case "checkoutBest":
      // A live trial gets Subscribe & Save; an expired trial or canceled account gets the $9 comeback.
      return (ctx.flags.on_trial ?? ctx.meta?.subscriptionStatus === "trialing") ? "/billing?plan=monthly" : "/billing?offer=comeback";
    case "switchAnnual":
      // Current monthly subscribers: opens the in-app switch panel on Billing (SwitchToAnnualPanel).
      return "/billing?switch=annual";
    case "updateCard":
      return "/billing";
    case "academy":
      return "/admin/academy";
    case "walkthroughVideo":
      return "/admin/academy/welcome-first-project";
    case "setupCall":
      return process.env.LIFECYCLE_SETUP_CALL_URL?.trim() || `mailto:${founderEmail()}?subject=${encodeURIComponent("Setup call")}`;
    case "featureRequest":
      return `mailto:${founderEmail()}?subject=${encodeURIComponent("What ShootPortal should do next")}`;
    case "compare":
      return "/compare";
    case "referral":
      // The referral card (link, copy button, counts), not the public /r/<code> link itself: a
      // click on that would set a referral cookie on the referrer's own browser and land them on
      // signup. Emails that want the shareable URL in the text can use ctx.referralUrl directly.
      return "/billing#referral";
    case "review":
      // ShootPortal's G2 review form. LIFECYCLE_REVIEW_URL can point it somewhere else.
      return process.env.LIFECYCLE_REVIEW_URL?.trim() || G2_REVIEW_URL;
    case "partnerDashboard":
      return "/partner/dashboard";
    case "partnerKit":
      return "/partner/kit";
    case "partnerPayouts":
      return "/partner/payouts";
    case "partnerPayoutSetup":
      return "/partner/payout-details";
    case "platformBusiness":
      return `/platform/businesses/${encodeURIComponent(ctx.subjectId)}`;
    default: {
      const action = actionForLink(key);
      if (action) {
        // Plain (preview) URL for a one-click action: the preferences page, which explains it.
        return `/email-preferences?preview=${encodeURIComponent(key)}`;
      }
      return "/admin";
    }
  }
}

function isOffSite(path: string): boolean {
  if (path.startsWith("/")) return false;
  try {
    const u = new URL(path);
    return u.origin !== new URL(siteUrl()).origin;
  } catch {
    return true;
  }
}

/** Absolute destination URL for a link key (no tracking, no UTM). */
export function destinationFor(key: LifecycleLinkKey, ctx: LifecycleContext): string {
  const path = destinationPath(key, ctx);
  return path.startsWith("/") ? `${siteUrl()}${path}` : path;
}

/** Add UTM tags to an own-site path or URL, keeping its hash at the end. */
export function withUtm(pathOrUrl: string, sequenceKey: string, stepKey: string): string {
  const [beforeHash, hash] = pathOrUrl.split("#", 2);
  const sep = beforeHash.includes("?") ? "&" : "?";
  const utm = `utm_source=lifecycle&utm_medium=email&utm_campaign=${encodeURIComponent(sequenceKey)}&utm_content=${encodeURIComponent(stepKey)}`;
  return `${beforeHash}${sep}${utm}${hash != null ? `#${hash}` : ""}`;
}

/** Own-site path for a full own-site URL (tokens carry paths so the click route stays on-site). */
function toSitePath(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("/")) return pathOrUrl;
  try {
    const u = new URL(pathOrUrl);
    return `${u.pathname}${u.search}${u.hash}`;
  } catch {
    return "/";
  }
}

export function buildLinkResolver(input: {
  ctx: LifecycleContext;
  sequenceKey: string;
  stepKey: string;
  enrollmentId?: string | null;
  preview?: boolean;
  /** Address the links are for (defaults to the primary recipient). */
  recipient?: string | null;
}): (key: LifecycleLinkKey) => string {
  const { ctx, sequenceKey, stepKey } = input;
  const recipient = (input.recipient ?? ctx.recipients[0] ?? "").toLowerCase();
  const cache = new Map<string, string>();
  return (key: LifecycleLinkKey) => {
    const hit = cache.get(key);
    if (hit) return hit;
    let url: string;
    const action = actionForLink(key);
    const path = destinationPath(key, ctx);
    if (input.preview || !recipient) {
      url = path.startsWith("/") ? `${siteUrl()}${path}` : path;
    } else if (action) {
      const token = signLifecycleToken({
        a: action.a,
        ...(action.v != null ? { v: action.v } : {}),
        s: ctx.subjectId,
        e: recipient,
        ...(input.enrollmentId ? { n: input.enrollmentId } : {}),
        k: stepKey,
      });
      url = `${siteUrl()}/api/lifecycle/a?t=${encodeURIComponent(token)}`;
    } else if (isOffSite(path)) {
      url = path;
    } else {
      const token = signLifecycleToken({
        a: "click",
        v: withUtm(`${siteUrl()}${toSitePath(path)}`, sequenceKey, stepKey),
        s: ctx.subjectId,
        e: recipient,
        ...(input.enrollmentId ? { n: input.enrollmentId } : {}),
        k: stepKey,
      });
      url = `${siteUrl()}/api/lifecycle/c?t=${encodeURIComponent(token)}`;
    }
    cache.set(key, url);
    return url;
  };
}

/** Footer links: the preferences page and the one-click unsubscribe (also used for List-Unsubscribe). */
export function buildFooterLinks(input: {
  ctx: LifecycleContext;
  recipient?: string | null;
  preview?: boolean;
  stepKey?: string;
}): { preferences: string; unsubscribe: string; unsubscribePost: string } {
  const site = siteUrl();
  const recipient = (input.recipient ?? input.ctx.recipients[0] ?? "").toLowerCase();
  if (input.preview || !recipient) {
    return {
      preferences: `${site}/email-preferences`,
      unsubscribe: `${site}/email-preferences?confirm=unsubscribe`,
      unsubscribePost: `${site}/api/lifecycle/unsubscribe`,
    };
  }
  const prefsToken = signLifecycleToken({ a: "prefs", s: input.ctx.subjectId, e: recipient });
  const stopToken = signLifecycleToken({ a: "stop", s: input.ctx.subjectId, e: recipient, ...(input.stepKey ? { k: input.stepKey } : {}) });
  return {
    preferences: `${site}/email-preferences?t=${encodeURIComponent(prefsToken)}`,
    // GET shows the preferences page with unsubscribe confirmed; POST (RFC 8058) unsubscribes.
    unsubscribe: `${site}/api/lifecycle/unsubscribe?t=${encodeURIComponent(stopToken)}`,
    unsubscribePost: `${site}/api/lifecycle/unsubscribe?t=${encodeURIComponent(stopToken)}`,
  };
}

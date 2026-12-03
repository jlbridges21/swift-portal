/**
 * Validation for the Google links a business saves (profile / Maps link, review link).
 * Only https URLs on Google's own hosts are accepted; nothing is fetched or followed, and the
 * dashboard opens them with rel="noopener noreferrer". A saved link proves nothing about
 * ownership or Google verification — the UI labels it "Linked by you".
 */

const PROFILE_HOSTS = new Set([
  "maps.app.goo.gl",
  "goo.gl",
  "g.page",
  "g.co",
  "share.google",
  "www.google.com",
  "google.com",
  "maps.google.com",
  "business.google.com",
  "local.google.com",
]);

const REVIEW_HOSTS = new Set(["g.page", "search.google.com", "www.google.com", "google.com", "maps.app.goo.gl", "share.google", "g.co"]);

export type LinkCheck = { ok: true; url: string } | { ok: false; error: string };

function parse(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500 || /\s/.test(trimmed)) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    return u;
  } catch {
    return null;
  }
}

export function validateProfileUrl(raw: string): LinkCheck {
  const u = parse(raw);
  if (!u) return { ok: false, error: "Paste the full link from Google (it starts with https://)." };
  if (u.protocol !== "https:" || u.username || u.password || u.port) return { ok: false, error: "Use a secure https:// link from Google." };
  const host = u.hostname.toLowerCase();
  if (!PROFILE_HOSTS.has(host)) return { ok: false, error: "That doesn’t look like a Google Maps or Business Profile link." };
  const path = u.pathname;
  if (host === "goo.gl" && !path.startsWith("/maps")) return { ok: false, error: "That short link isn’t a Google Maps link." };
  if (host === "g.co" && !path.startsWith("/kgs")) return { ok: false, error: "That short link isn’t a Google business link." };
  if ((host === "www.google.com" || host === "google.com") && !(path.startsWith("/maps") || path === "/search" || path.startsWith("/local"))) {
    return { ok: false, error: "Use the link to your business on Google Maps." };
  }
  if (path.length < 2 && !u.search) return { ok: false, error: "That link is missing the part that points to your business." };
  u.hash = "";
  return { ok: true, url: u.toString() };
}

export function validateReviewUrl(raw: string): LinkCheck {
  const u = parse(raw);
  if (!u) return { ok: false, error: "Paste the full review link from Google (it starts with https://)." };
  if (u.protocol !== "https:" || u.username || u.password || u.port) return { ok: false, error: "Use a secure https:// link from Google." };
  const host = u.hostname.toLowerCase();
  if (!REVIEW_HOSTS.has(host)) return { ok: false, error: "That doesn’t look like a Google review link." };
  const path = u.pathname;
  const looksLikeReview =
    (host === "g.page" && /^\/r\/[A-Za-z0-9_-]+\/review\/?$/.test(path)) ||
    (host === "search.google.com" && path.startsWith("/local/writereview") && u.searchParams.has("placeid")) ||
    ((host === "www.google.com" || host === "google.com") && (path.startsWith("/maps") || path === "/search")) ||
    ((host === "maps.app.goo.gl" || host === "share.google") && path.length > 3) ||
    (host === "g.co" && path.startsWith("/kgs/"));
  if (!looksLikeReview) return { ok: false, error: "Use the “Get more reviews” link from your Business Profile." };
  u.hash = "";
  return { ok: true, url: u.toString() };
}

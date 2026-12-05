import { NextResponse, type NextRequest } from "next/server";
import { signLifecycleToken } from "@/lib/lifecycle/tokens";
import { sendPlatformEmail } from "@/lib/platform-email";
import { getSiteUrl } from "@/lib/site-metadata";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const perEmail = new Map<string, number>();
const perIp = new Map<string, number[]>();

/**
 * POST { email } — "Email me a link": sends a signed link to /email-preferences for that address.
 * Always answers the same way (no hint whether we know the address), and only the inbox owner can
 * use the link. Throttled per address (one per 2 minutes) and per IP (5 per 10 minutes).
 */
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as { email?: unknown };
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }
  const now = Date.now();
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || "unknown";
  const recent = (perIp.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ ok: false, error: "Too many requests. Try again in a few minutes." }, { status: 429 });
  perIp.set(ip, [...recent, now]);
  const last = perEmail.get(email) ?? 0;
  if (now - last < 2 * 60_000) return NextResponse.json({ ok: true });
  perEmail.set(email, now);

  const token = signLifecycleToken({ a: "prefs", s: "self", e: email });
  const url = `${getSiteUrl().replace(/\/$/, "")}/email-preferences?t=${encodeURIComponent(token)}`;
  const res = await sendPlatformEmail({
    to: email,
    subject: "Your ShootPortal email preferences link",
    title: "Manage your email preferences",
    body: "Here's your link to choose which ShootPortal emails you get. It works for 180 days, and only for this address.\n\nIf you didn't ask for this, you can ignore it. Nothing changes until you choose.",
    ctaLabel: "Manage my email preferences",
    ctaUrl: url,
    keepCopy: false,
  });
  if (!res.sent) console.warn("[preferences/link] not sent", { reason: res.skipReason ?? res.error });
  return NextResponse.json({ ok: true });
}

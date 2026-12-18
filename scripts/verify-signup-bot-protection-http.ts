/**
 * Drives the real POST /api/signup on a running dev server through every bot-check rejection.
 * NEVER creates an account: each request also carries an invalid password and a reserved
 * subdomain, and the script aborts unless the page shows Turnstile is on.
 *
 * Start the server with Cloudflare's always-pass test keys, then run:
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA \
 *   TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA npx next dev -p 3031
 *   BASE_URL=http://localhost:3031 npx tsx scripts/verify-signup-bot-protection-http.ts
 */
const BASE = process.env.BASE_URL ?? "http://localhost:3031";

let failures = 0;
const check = (ok: boolean, label: string, extra?: unknown) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${!ok && extra !== undefined ? `  → ${JSON.stringify(extra)}` : ""}`);
  if (!ok) failures += 1;
};
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function formToken(): Promise<string> {
  const html = await (await fetch(`${BASE}/signup`)).text();
  if (!html.includes("1x00000000000000000000AA")) {
    console.error("Turnstile test site key not found on /signup: start the server with the test keys. Aborting (no requests sent).");
    process.exit(2);
  }
  const m = html.match(/formToken\\?":\\?"(\d{10,16}\.[A-Za-z0-9_-]{20,})/);
  if (!m) throw new Error("formToken not found in /signup");
  return m[1];
}

let ipSeq = 10;
async function post(body: Record<string, unknown>, ip = `198.51.100.${ipSeq++}`) {
  const res = await fetch(`${BASE}/api/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-real-ip": ip, "user-agent": "verify-signup-bot-protection-http" },
    // Safety net: invalid password + reserved slug, so nothing past the bot checks could create an account.
    body: JSON.stringify({ name: "Verify Script Studio", slug: "admin", password: "x", email: "verify@example.com", ...body }),
  });
  const data = (await res.json().catch(() => ({}))) as { code?: string; error?: string };
  return { status: res.status, code: data.code, error: data.error, retryAfter: res.headers.get("retry-after") };
}

async function main() {
  const token = await formToken();
  check(/^\d+\./.test(token), "signup page renders a signed form token");

  const fast = await post({ formToken: token, turnstileToken: "XXXX.DUMMY.TOKEN.XXXX" });
  check(fast.status === 400 && fast.code === "too_fast", "submit < 2 s after load → 400 too_fast", fast);

  await sleep(2_300);

  const honey = await post({ formToken: token, turnstileToken: "XXXX.DUMMY.TOKEN.XXXX", contact_fax_ext: "123" });
  check(honey.status === 400 && honey.code === "honeypot", "filled honeypot → 400 honeypot", honey);

  const tampered = await post({ formToken: token.replace(/^\d{3}/, "100"), turnstileToken: "XXXX.DUMMY.TOKEN.XXXX" });
  check(tampered.status === 400 && tampered.code === "form_token_invalid", "tampered token → 400 form_token_invalid", tampered);

  const sms = await post({ formToken: token, turnstileToken: "XXXX.DUMMY.TOKEN.XXXX", email: "9176678299@tmomail.net" });
  check(sms.status === 400 && sms.code === "blocked_email_domain", "SMS gateway email → 400 blocked_email_domain", sms);

  const disp = await post({ formToken: token, turnstileToken: "XXXX.DUMMY.TOKEN.XXXX", email: "a@mailinator.com" });
  check(disp.status === 400 && disp.code === "blocked_email_domain", "disposable email → 400 blocked_email_domain", disp);

  const noTs = await post({ formToken: token });
  check(noTs.status === 400 && noTs.code === "turnstile_failed", "missing Turnstile token → 400 turnstile_failed", noTs);

  // Passing every bot check reaches normal validation (stopped there by the bad password).
  const passes = await post({ formToken: token, turnstileToken: "XXXX.DUMMY.TOKEN.XXXX" });
  check(passes.status === 400 && passes.code === "validation_failed", "all bot checks pass → reaches normal signup validation", passes);

  const ip = "198.51.100.250";
  const r1 = await post({ formToken: token, contact_fax_ext: "1" }, ip);
  const r2 = await post({ formToken: token, contact_fax_ext: "1" }, ip);
  const r3 = await post({ formToken: token, contact_fax_ext: "1" }, ip);
  check(r1.status === 400 && r2.status === 400, "first two attempts from one IP answered normally", [r1, r2]);
  check(r3.status === 429 && r3.code === "rate_limited" && Number(r3.retryAfter) > 0, "third attempt in a minute → 429 + Retry-After", r3);

  console.log(failures ? `\n${failures} check(s) FAILED` : "\nAll HTTP signup bot-check paths behave as expected.");
  process.exit(failures ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

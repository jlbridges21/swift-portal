# Signup bot protection

Why: in Dec 2026 bots created trial accounts ("Jiwpgjgj LLC", …) with other people's addresses,
including SMS gateways (`@tmomail.net`). Each one triggered trial emails and a founder alert, which
puts shootportal.app's sending reputation at risk.

## Layers on `POST /api/signup` (src/lib/signup-bot-guard.ts)

| # | Check | Block reason | Status |
|---|-------|--------------|--------|
| 1 | Per-IP rate limit: 2/minute, 5/hour (`signup_attempts`, memory before v160) | `rate_limited` | 429 + Retry-After |
| 2 | Honeypot `contact_fax_ext` filled | `honeypot` | 400 |
| 3 | Signed form-load timestamp: under 2 s, over 24 h, or forged | `too_fast` / `form_token_invalid` | 400 |
| 4 | SMS gateway or disposable email domain (src/lib/signup-email-domains.ts) | `blocked_email_domain` | 400 |
| 5 | Cloudflare Turnstile (managed / interaction-only), hostname + action checked | `turnstile_failed` | 400 |

No name heuristics. The existing "3 accounts per IP per hour" success cap is still in place.

Every block is logged as `[signup-blocked] reason=… ip=…` with the user agent and email domain. Once v160 is applied, every attempt is also stored in `signup_attempts` (hashed IP, outcome, UA, email domain):

```sql
select outcome, count(*) from signup_attempts where created_at > now() - interval '7 days' group by 1 order by 2 desc;
select created_at, outcome, detail, email_domain, user_agent from signup_attempts order by created_at desc limit 100;
```

If `allowed` stays low while real signups drop, look at the `detail` column. `turnstile_not_configured`
or `turnstile_unavailable` there means Turnstile was skipped for that attempt.

## Email verification hold (src/lib/signup-email-verification.ts)

Supabase "Confirm email" is **off** for this project: owners land in their portal straight away, and
`auth.users.email_confirmed_at` is set at creation. So it proves nothing. Instead:

- Each email+password signup gets a `signup_email_verifications` row, written right after the
  business row, plus one "Confirm your email" email.
- Until the owner clicks **Confirm my email** (POST, so link scanners can't confirm), the lifecycle
  engine skips the business for every trigger. That covers trial drips, the O1 founder alert, and
  referral notices about it. The legacy daily lifecycle job skips it too. Portal access is unchanged.
- Admins see a "Confirm your email" banner with **Resend email** (`POST /api/admin/email-verification/resend`,
  60 s cooldown, 6 sends max).
- Never held: every business that existed before v160, Google sign-ups, and /platform-created accounts.
  None of these have a row.
- If the hold table can't be read, businesses created in the last 30 days are held for that run
  (fails closed). Older ones carry on as normal.

## Production setup

1. Apply `supabase/migration-v160-signup-bot-protection.sql`. Until then, rate limits are per instance and
   nobody is held.
2. Cloudflare dashboard → Turnstile → Add widget: hostnames `shootportal.app`, `www.shootportal.app`;
   mode **Managed**. Then set in Vercel (Production + Preview):
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   - `TURNSTILE_SECRET_KEY`
   - optional `TURNSTILE_ALLOWED_HOSTNAMES` (comma-separated, for preview domains)
   - optional `SIGNUP_FORM_SECRET` (a random 32+ byte string; otherwise derived from the service role key)
   - only if traffic is proxied through Cloudflare: `TRUST_CF_CONNECTING_IP=1`
3. Redeploy, so the `NEXT_PUBLIC_` key is built into the page.

With no Turnstile keys, Turnstile is skipped (logged) and the other layers still run. Local dev and
CI need nothing. To exercise it locally, use Cloudflare's test keys: site `1x00000000000000000000AA`
and secret `1x0000000000000000000000000000000AA`, which always pass.

## Tests

- `npm run test:signup-bot-protection`: pure, covering every layer, the lifecycle hold, and untouched flows.
- `npm run test:signup-bot-protection-http`: against a dev server started with the test keys.
  It drives the real route through each rejection and never creates an account.

## Bot cleanup (Dec 2026)

```bash
npm run cleanup:bot-signups              # dry run: lists the 6 businesses, users, queued emails
npm run cleanup:bot-signups -- --execute # exits their queued lifecycle steps, then hard-deletes them
```

Only the six named businesses can be touched. Each must match exactly on name and slug, have
`created_via = signup`, have been created on Dec 17–18 2026, never have paid, and not be protected
or comped. Otherwise the script stops before deleting anything.

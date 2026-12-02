/**
 * Partner invites — ShootPortal-owned, long-lived (30 days), single-use.
 *
 * Why not Supabase's invite link: its email OTP expires within 24 hours, so a partner who
 * opens the email a week later lands on "link expired" with no way forward. Instead we
 * store a sha256 of a random token on the partner row (migration v144) and email
 * /partner-invite/{token}. That page lets the partner create their password, then signs
 * them straight into /partner/dashboard.
 *
 * Partner-only accounts are profiles with role=client and no business — they never get
 * ShootPortal admin access. Someone who already has a real ShootPortal login (business
 * owner, staff, client with a portal) is linked instead and told to sign in as usual.
 */

import { createHash, randomBytes } from "node:crypto";
import { createServiceClient } from "@/lib/supabase/server";
import { getPlatformApexOrigin } from "@/lib/portal-url";
import { authConfirmUrl, buildAuthConfirmLink } from "@/lib/auth-confirm";
import { writePlatformAudit } from "@/lib/platform-audit";
import {
  sendPartnerApprovedExistingEmail,
  sendPartnerApprovedInviteEmail,
} from "@/lib/partner-lifecycle-email";
import {
  findProfileIdByEmail,
  getPartnerById,
  normalizePartnerEmail,
  type PartnerActor,
  type PartnerRow,
} from "@/lib/partners";

export const PARTNER_INVITE_TTL_DAYS = 30;
export const PARTNER_PASSWORD_MIN = 8;

export type PartnerInviteFields = {
  invite_token_hash?: string | null;
  invite_expires_at?: string | null;
  invite_sent_at?: string | null;
  invite_accepted_at?: string | null;
};

export type PartnerInviteStatus =
  | "accepted" // has a working login (set password from invite, or existing ShootPortal user)
  | "pending" // invite sent, not accepted, not expired
  | "expired" // invite sent, link expired
  | "not_sent"; // no invite on record

export function hashPartnerInviteToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

export function partnerInviteUrl(token: string): string {
  return `${getPlatformApexOrigin().replace(/\/$/, "")}/partner-invite/${encodeURIComponent(token)}`;
}

/** Postgres undefined column (42703) or PostgREST schema-cache miss — v144 not applied yet. */
function isMissingInviteColumns(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  if (error.code === "42703" || error.code === "PGRST204") return true;
  return /invite_(token_hash|expires_at|sent_at|accepted_at)/.test(error.message ?? "");
}

export type AccountKind =
  /** No auth user / profile for this email yet. */
  | { kind: "none" }
  /** Login exists but only as a partner (role client, no business, no client portal). */
  | { kind: "partner_only"; userId: string }
  /** A real ShootPortal login (business owner, staff, client, super admin). */
  | { kind: "shootportal_user"; userId: string };

/** Decide how a partner email relates to existing ShootPortal accounts. */
export async function resolvePartnerAccountKind(
  email: string,
  linkedUserId: string | null
): Promise<AccountKind> {
  const raw = await createServiceClient();
  const userId = linkedUserId ?? (await findProfileIdByEmail(email));
  if (!userId) return { kind: "none" };

  const { data: profile } = await raw
    .from("profiles")
    .select("id, role, business_id")
    .eq("id", userId)
    .maybeSingle();
  if (!profile) {
    // Auth user without a profile row (trigger failure) — treat as partner-only so the
    // invite can still set a password; the profile is not needed for /partner.
    return { kind: "partner_only", userId };
  }
  if (profile.role !== "client" || profile.business_id) {
    return { kind: "shootportal_user", userId };
  }
  const { count } = await raw
    .from("clients")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId);
  if ((count ?? 0) > 0) return { kind: "shootportal_user", userId };
  return { kind: "partner_only", userId };
}

export async function getPartnerInviteStatus(
  partner: PartnerRow & PartnerInviteFields
): Promise<PartnerInviteStatus> {
  if (partner.invite_accepted_at) return "accepted";

  let legacyInvitedAt: string | null = null;
  if (partner.user_id) {
    const raw = await createServiceClient();
    const { data } = await raw.auth.admin.getUserById(partner.user_id);
    const user = data?.user;
    // Signed in at least once and not stuck on a forced password change → working login.
    if (user?.last_sign_in_at && user.user_metadata?.must_change_password !== true) {
      return "accepted";
    }
    legacyInvitedAt = user?.invited_at ?? null;
  }

  if (partner.invite_token_hash && partner.invite_expires_at) {
    return new Date(partner.invite_expires_at).getTime() > Date.now() ? "pending" : "expired";
  }
  if (partner.invite_sent_at) return "expired";
  if (legacyInvitedAt) {
    // Old Supabase invite links live ≤ 24h.
    return Date.now() - new Date(legacyInvitedAt).getTime() < 86_400_000 ? "pending" : "expired";
  }
  return "not_sent";
}

/** Cheap list-view status (no auth lookups). */
export function partnerInviteStatusFromRow(
  partner: PartnerRow & PartnerInviteFields
): PartnerInviteStatus | null {
  if (partner.invite_accepted_at) return "accepted";
  if (partner.invite_token_hash && partner.invite_expires_at) {
    return new Date(partner.invite_expires_at).getTime() > Date.now() ? "pending" : "expired";
  }
  return null;
}

export type SendPartnerInviteResult = {
  /** What we did. */
  mode: "invite_link" | "linked_existing" | "legacy_supabase_invite" | "legacy_recovery_link";
  sent: boolean;
  error: string | null;
  inviteUrl: string | null;
  expiresAt: string | null;
};

/**
 * Send (or re-send) the partner invite. Safe to call repeatedly — each call issues a
 * fresh link and invalidates the previous one.
 */
export async function sendPartnerInvite(
  partnerId: string,
  actor: PartnerActor
): Promise<SendPartnerInviteResult> {
  const partner = (await getPartnerById(partnerId)) as (PartnerRow & PartnerInviteFields) | null;
  if (!partner) throw new Error("Partner not found.");
  if (partner.status !== "active") {
    throw new Error("Reactivate this partner before sending an invite.");
  }

  const raw = await createServiceClient();
  const email = normalizePartnerEmail(partner.email);
  const account = await resolvePartnerAccountKind(email, partner.user_id);

  let result: SendPartnerInviteResult;

  if (account.kind === "shootportal_user") {
    // Existing ShootPortal login — never touch their password. Link + "sign in" email.
    if (partner.user_id !== account.userId) {
      await raw.from("partners").update({ user_id: account.userId }).eq("id", partner.id);
    }
    const mail = await sendPartnerApprovedExistingEmail({
      partnerId: partner.id,
      email,
      partnerName: partner.name,
      commissionRatePct: partner.commission_rate_pct,
      referralCode: partner.referral_code,
      allowRepeat: true,
    });
    result = {
      mode: "linked_existing",
      sent: Boolean(mail.sent),
      error: mail.sent ? null : describeMailFailure(mail),
      inviteUrl: null,
      expiresAt: null,
    };
  } else {
    if (account.kind === "partner_only" && partner.user_id !== account.userId) {
      await raw.from("partners").update({ user_id: account.userId }).eq("id", partner.id);
    }

    const token = randomBytes(32).toString("base64url");
    const now = new Date();
    const expiresAt = new Date(now.getTime() + PARTNER_INVITE_TTL_DAYS * 86_400_000).toISOString();
    const { error: tokenError } = await raw
      .from("partners")
      .update({
        invite_token_hash: hashPartnerInviteToken(token),
        invite_expires_at: expiresAt,
        invite_sent_at: now.toISOString(),
      })
      .eq("id", partner.id);

    if (!tokenError) {
      const inviteUrl = partnerInviteUrl(token);
      const mail = await sendPartnerApprovedInviteEmail({
        partnerId: partner.id,
        email,
        partnerName: partner.name,
        commissionRatePct: partner.commission_rate_pct,
        referralCode: partner.referral_code,
        inviteUrl,
        allowRepeat: true,
      });
      if (!mail.sent) {
        // Email didn't go out — put the previous invite back so the console doesn't claim
        // "Invite sent" and an earlier, still-valid link keeps working.
        await raw
          .from("partners")
          .update({
            invite_token_hash: partner.invite_token_hash ?? null,
            invite_expires_at: partner.invite_expires_at ?? null,
            invite_sent_at: partner.invite_sent_at ?? null,
          })
          .eq("id", partner.id);
      }
      result = {
        mode: "invite_link",
        sent: Boolean(mail.sent),
        error: mail.sent ? null : describeMailFailure(mail),
        inviteUrl: mail.sent ? inviteUrl : null,
        expiresAt: mail.sent ? expiresAt : null,
      };
    } else if (isMissingInviteColumns(tokenError)) {
      result = await sendLegacyInvite(partner, account);
    } else {
      throw new Error(tokenError.message || "Could not create invite link.");
    }
  }

  await writePlatformAudit({
    actorUserId: actor.id,
    actorEmail: actor.email,
    action: "partner.invite_send",
    targetType: "partner",
    targetId: partner.id,
    metadata: { email, mode: result.mode, sent: result.sent, error: result.error },
  });

  return result;
}

/**
 * Pre-v144 fallback: Supabase invite (new email) or recovery link (auth user already exists
 * from an earlier invite). Both land on the set-password screen, then /partner/dashboard.
 * These links expire per the Supabase project's email OTP setting (≤ 24h).
 */
async function sendLegacyInvite(
  partner: PartnerRow,
  account: AccountKind
): Promise<SendPartnerInviteResult> {
  const raw = await createServiceClient();
  const email = normalizePartnerEmail(partner.email);
  const apex = getPlatformApexOrigin();
  const type = account.kind === "none" ? "invite" : "recovery";

  const { data, error } = await raw.auth.admin.generateLink(
    type === "invite"
      ? {
          type: "invite",
          email,
          options: { data: { full_name: partner.name }, redirectTo: authConfirmUrl(apex) },
        }
      : { type: "recovery", email, options: { redirectTo: authConfirmUrl(apex) } }
  );
  const hashed = data?.properties?.hashed_token?.trim();
  if (error || !hashed) {
    return {
      mode: type === "invite" ? "legacy_supabase_invite" : "legacy_recovery_link",
      sent: false,
      error: error?.message || "Could not generate link.",
      inviteUrl: null,
      expiresAt: null,
    };
  }
  if (type === "invite" && data.user?.id) {
    await raw.from("partners").update({ user_id: data.user.id }).eq("id", partner.id);
  }
  const inviteUrl = buildAuthConfirmLink({
    portalOrigin: apex,
    tokenHash: hashed,
    type,
    nextPath: "/partner/dashboard",
  });
  const mail = await sendPartnerApprovedInviteEmail({
    partnerId: partner.id,
    email,
    partnerName: partner.name,
    commissionRatePct: partner.commission_rate_pct,
    referralCode: partner.referral_code,
    inviteUrl,
    allowRepeat: true,
  });
  return {
    mode: type === "invite" ? "legacy_supabase_invite" : "legacy_recovery_link",
    sent: Boolean(mail.sent),
    error: mail.sent ? null : describeMailFailure(mail),
    inviteUrl,
    expiresAt: null,
  };
}

/** Human-readable reason an invite email didn't send (never a raw code like "already_sent"). */
function describeMailFailure(mail: { error?: string | null; skipReason?: string }): string {
  if (mail.skipReason === "template_inactive") {
    return "The partner invite email template is turned off (Platform → Lifecycle emails).";
  }
  if (mail.skipReason === "unresolved_template_variables") {
    return "The invite email template has a variable that couldn't be filled in. Check Lifecycle emails.";
  }
  if (mail.error) return `The invite email couldn't be sent: ${mail.error}`;
  return "The invite email couldn't be sent. Try again in a minute.";
}

export type PartnerInviteLookup =
  | {
      ok: true;
      partner: PartnerRow & PartnerInviteFields;
      account: AccountKind;
    }
  | { ok: false; reason: "invalid" | "expired" | "suspended" | "used" };

/** Resolve a raw invite token from the URL. Never reveals partner data for bad tokens. */
export async function lookupPartnerInvite(token: string): Promise<PartnerInviteLookup> {
  const trimmed = token.trim();
  if (!/^[A-Za-z0-9_-]{32,128}$/.test(trimmed)) return { ok: false, reason: "invalid" };
  const raw = await createServiceClient();
  const { data, error } = await raw
    .from("partners")
    .select("*")
    .eq("invite_token_hash", hashPartnerInviteToken(trimmed))
    .maybeSingle();
  if (error || !data) return { ok: false, reason: "invalid" };
  const partner = data as PartnerRow & PartnerInviteFields;
  if (partner.status !== "active") return { ok: false, reason: "suspended" };
  if (!partner.invite_expires_at || new Date(partner.invite_expires_at).getTime() <= Date.now()) {
    return { ok: false, reason: "expired" };
  }
  const account = await resolvePartnerAccountKind(partner.email, partner.user_id);
  return { ok: true, partner, account };
}

export type AcceptPartnerInviteResult =
  | { ok: true; email: string; mode: "password_set" | "existing_login" }
  | { ok: false; error: string; status: number };

/**
 * Create (or finish) the partner's login with the password they chose, link it to the
 * partner row, and burn the token. The caller signs the browser in afterwards.
 */
export async function acceptPartnerInvite(
  token: string,
  password: string
): Promise<AcceptPartnerInviteResult> {
  const lookup = await lookupPartnerInvite(token);
  if (!lookup.ok) {
    const error =
      lookup.reason === "expired"
        ? "This invite link has expired. Ask ShootPortal to send a new one."
        : lookup.reason === "suspended"
          ? "This partner account is not active."
          : "This invite link is not valid. It may have already been used.";
    return { ok: false, error, status: lookup.reason === "invalid" ? 404 : 410 };
  }

  const { partner, account } = lookup;
  const email = normalizePartnerEmail(partner.email);
  const raw = await createServiceClient();
  let userId: string;
  let mode: "password_set" | "existing_login" = "password_set";

  if (account.kind === "shootportal_user") {
    // Never overwrite a real ShootPortal login's password from an invite link.
    userId = account.userId;
    mode = "existing_login";
  } else {
    if (password.length < PARTNER_PASSWORD_MIN) {
      return {
        ok: false,
        error: `Password must be at least ${PARTNER_PASSWORD_MIN} characters.`,
        status: 400,
      };
    }
    if (account.kind === "partner_only") {
      userId = account.userId;
      const { error } = await raw.auth.admin.updateUserById(userId, {
        password,
        email_confirm: true,
        user_metadata: { must_change_password: false, full_name: partner.name },
      });
      if (error) return { ok: false, error: error.message, status: 400 };
    } else {
      const { data, error } = await raw.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        // Do NOT set role — partners are linked via partners.user_id only (profile = client).
        user_metadata: { full_name: partner.name },
      });
      if (error || !data.user) {
        return { ok: false, error: error?.message || "Could not create account.", status: 400 };
      }
      userId = data.user.id;
    }
  }

  const { error: linkError } = await raw
    .from("partners")
    .update({
      user_id: userId,
      invite_token_hash: null,
      invite_accepted_at: new Date().toISOString(),
    })
    .eq("id", partner.id);
  if (linkError) return { ok: false, error: linkError.message, status: 500 };

  await writePlatformAudit({
    actorUserId: userId,
    actorEmail: email,
    action: "partner.invite_accept",
    targetType: "partner",
    targetId: partner.id,
    metadata: { mode },
  });

  return { ok: true, email, mode };
}

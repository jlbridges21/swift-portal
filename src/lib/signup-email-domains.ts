/**
 * Email domains a self-serve signup may not use.
 *
 * - SMS/MMS gateways: an "email" here is someone's phone. Bots paste these (and other people's
 *   addresses) so our trial emails land on a third party, which hurts shootportal.app's sender
 *   reputation.
 * - Disposable / throwaway inboxes.
 *
 * Exact domain or any subdomain of one (e.g. "mms.att.net" also blocks "x.mms.att.net").
 * Never add a mainstream mailbox provider (gmail, outlook, icloud, yahoo, proton…) or anything a
 * real business might use; scripts/verify-signup-bot-protection.ts asserts those stay allowed.
 */

export const SMS_GATEWAY_DOMAINS: readonly string[] = [
  // T-Mobile / Metro
  "tmomail.net",
  "mymetropcs.com",
  "metropcs.sms.us",
  // Verizon
  "vtext.com",
  "vzwpix.com",
  "mypixmessages.com",
  // AT&T / Cricket
  "txt.att.net",
  "mms.att.net",
  "mmode.com",
  "sms.cricketwireless.net",
  "mms.cricketwireless.net",
  // Sprint / Boost / Virgin
  "messaging.sprintpcs.com",
  "pm.sprint.com",
  "sms.myboostmobile.com",
  "myboostmobile.com",
  "vmobl.com",
  "vmpix.com",
  // Google Fi, US Cellular, Ting, Consumer Cellular, Republic, Xfinity, Page Plus, C Spire
  "msg.fi.google.com",
  "email.uscc.net",
  "mms.uscc.net",
  "message.ting.com",
  "mailmymobile.net",
  "text.republicwireless.com",
  "vtext.xfinity.com",
  "vtext.comcast.net",
  "mypixmessages.xfinity.com",
  "vtext.pageplus.com",
  "cspire1.com",
  // Canada
  "txt.bell.ca",
  "pcs.rogers.com",
  "msg.telus.com",
  "fido.ca",
  "txt.freedommobile.ca",
  "text.mtsmobility.com",
  "vmobile.ca",
];

export const DISPOSABLE_EMAIL_DOMAINS: readonly string[] = [
  "mailinator.com",
  "mailinator.net",
  "mailinator2.com",
  "guerrillamail.com",
  "guerrillamail.org",
  "guerrillamail.net",
  "guerrillamail.biz",
  "guerrillamail.de",
  "guerrillamailblock.com",
  "grr.la",
  "pokemail.net",
  "spam4.me",
  "sharklasers.com",
  "10minutemail.com",
  "10minutemail.net",
  "10minemail.com",
  "20minutemail.com",
  "tempmail.com",
  "temp-mail.org",
  "temp-mail.io",
  "tempmail.net",
  "tempmailo.com",
  "tempmail.dev",
  "tempmail.plus",
  "tempr.email",
  "tempinbox.com",
  "throwawaymail.com",
  "throwam.com",
  "yopmail.com",
  "yopmail.net",
  "yopmail.fr",
  "trashmail.com",
  "trashmail.net",
  "trashmail.de",
  "trash-mail.com",
  "getnada.com",
  "nada.email",
  "dispostable.com",
  "maildrop.cc",
  "mailnesia.com",
  "mintemail.com",
  "mohmal.com",
  "moakt.com",
  "emailondeck.com",
  "fakeinbox.com",
  "fakemail.net",
  "mailcatch.com",
  "mailpoof.com",
  "mytemp.email",
  "mail.tm",
  "mail.gw",
  "inboxkitten.com",
  "burnermail.io",
  "spamgourmet.com",
  "spambox.us",
  "mailforspam.com",
  "discard.email",
  "discardmail.com",
  "33mail.com",
  "anonaddy.me",
  "getairmail.com",
  "harakirimail.com",
  "incognitomail.org",
  "jetable.org",
  "linshiyouxiang.net",
  "mvrht.net",
  "nowmymail.com",
  "owlymail.com",
  "spamdecoy.net",
  "tempail.com",
  "emailfake.com",
  "email-fake.com",
  "generator.email",
  "crazymailing.com",
  "cuvox.de",
  "dayrep.com",
  "einrot.com",
  "fleckens.hu",
  "gustr.com",
  "jourrapide.com",
  "rhyta.com",
  "superrito.com",
  "teleworm.us",
  "armyspy.com",
  "1secmail.com",
  "1secmail.org",
  "1secmail.net",
  "kzccv.com",
  "qiott.com",
  "wuuvo.com",
  "vjuum.com",
  "laafd.com",
  "txcct.com",
  "rteet.com",
  "dpptd.com",
  "byom.de",
  "dropmail.me",
  "emltmp.com",
  "spymail.one",
  "tmpmail.org",
  "tmpmail.net",
  "tmail.ws",
  "minuteinbox.com",
  "fexpost.com",
  "fextemp.com",
  "guerrillamail.info",
  "mailsac.com",
  "mailtemp.net",
];

const SMS_SET = new Set(SMS_GATEWAY_DOMAINS);
const DISPOSABLE_SET = new Set(DISPOSABLE_EMAIL_DOMAINS);

export function emailDomain(email: string): string {
  const at = email.trim().toLowerCase().lastIndexOf("@");
  return at >= 0 ? email.trim().toLowerCase().slice(at + 1).replace(/\.+$/, "") : "";
}

function matches(set: Set<string>, domain: string): boolean {
  if (!domain) return false;
  if (set.has(domain)) return true;
  const parts = domain.split(".");
  for (let i = 1; i < parts.length - 1; i++) {
    if (set.has(parts.slice(i).join("."))) return true;
  }
  return false;
}

export type BlockedEmailKind = "sms_gateway" | "disposable";

/** Why a signup email's domain is refused, or null when it's fine. */
export function blockedEmailDomainKind(email: string): BlockedEmailKind | null {
  const domain = emailDomain(email);
  if (matches(SMS_SET, domain)) return "sms_gateway";
  if (matches(DISPOSABLE_SET, domain)) return "disposable";
  return null;
}

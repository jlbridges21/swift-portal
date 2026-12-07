/**
 * O. Alerts to the founder. Not customer email: each one goes to LIFECYCLE_OWNER_ALERT_EMAIL
 * (default jackson@shootportal.app) the next time the engine runs (every 10 minutes), with the
 * details filled in by src/lib/lifecycle/founder-alerts.ts.
 *
 * O1 founder_new_signup    a business signed up: free trial, or "pay now" and skip the trial
 * O2 founder_new_customer  a business made its first payment: monthly or annual, and the price
 *
 * Like every sequence they start paused; switch them on in /platform/automations.
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { email } from "./helpers";

/** Where founder alerts go unless LIFECYCLE_OWNER_ALERT_EMAIL says otherwise. */
export const DEFAULT_FOUNDER_ALERT_EMAIL = "jackson@shootportal.app";

/** O1. New signup. */
export const founderNewSignup: SequenceDefinition = {
  key: "founder_new_signup",
  letter: "O1",
  name: "New signup alert",
  description: "Emails you the moment a new ShootPortal account signs up, whether they started the free trial or chose to pay now and skip it.",
  audience: "business",
  trigger: "business_signed_up",
  entry: "o1_signup",
  founderAlert: true,
  steps: [
    email({
      key: "o1_signup",
      code: "O1",
      label: "New signup",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "New ShootPortal signup: {{businessName}}",
        preheader: "{{signupPath}}.",
        eyebrow: "New signup",
        headline: "{{businessName}} just signed up",
        body: [
          "- **How they signed up:** {{signupPath}}\n- **Owner:** {{accountName}}\n- **Email:** {{accountEmail}}\n- **Signed up:** {{signupDate}}\n- **Came from:** {{referredBy}}",
          "You'll get a second alert if they become a paying customer, with the plan they chose and what they pay.",
        ].join("\n\n"),
        cta: { label: "Open their account", link: "platformBusiness" },
      },
    }),
  ],
};

/** O2. New paying customer (trial converted, paid at signup, or came back later). */
export const founderNewCustomer: SequenceDefinition = {
  key: "founder_new_customer",
  letter: "O2",
  name: "New paying customer alert",
  description: "Emails you when an account makes its first payment: monthly or annual, the price they pay, what the first charge was, and whether they converted from the trial or paid right away.",
  audience: "business",
  trigger: "became_paying",
  entry: "o2_customer",
  founderAlert: true,
  steps: [
    email({
      key: "o2_customer",
      code: "O2",
      label: "New paying customer",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "New paying customer: {{businessName}}",
        preheader: "{{billingInterval}} plan at {{recurringPrice}}. {{conversionPath}}.",
        eyebrow: "New paying customer",
        headline: "{{businessName}} is now paying you",
        body: [
          "- **Plan:** {{billingInterval}}\n- **Price:** {{recurringPrice}}\n- **First charge:** {{firstCharge}}\n- **How they got here:** {{conversionPath}}",
          "- **Owner:** {{accountName}}\n- **Email:** {{accountEmail}}\n- **Signed up:** {{signupDate}}\n- **Came from:** {{referredBy}}",
        ].join("\n\n"),
        cta: { label: "Open their account", link: "platformBusiness" },
      },
    }),
  ],
};

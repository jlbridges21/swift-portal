import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { cancellation } from "./cancellation";
import { customerGrowth } from "./customer-growth";
import { customerOnboarding } from "./customer-onboarding";
import { founderNewCustomer, founderNewSignup } from "./founder-alerts";
import { dataRetention } from "./data-retention";
import { dunning } from "./dunning";
import { nurture } from "./nurture";
import { partners } from "./partners";
import { priceLockIn } from "./price-lock-in";
import {
  annualRenewal,
  atRisk,
  cardExpiring,
  checkoutRecovery,
  customerAnniversary,
  monthlyUpdate,
  npsFollowup,
  partnerQuarterly,
  referralReward,
  referralSignup,
} from "./growth";
import { trialActivation } from "./trial-activation";
import { trialConversion } from "./trial-conversion";
import { winback } from "./winback";

/** Every sequence, in lifecycle order (the O founder alerts first, then A, B, C, H right after win-back, D, E, F, G dunning, G cancellation, P). */
export const SEQUENCES: SequenceDefinition[] = [
  founderNewSignup,
  founderNewCustomer,
  trialActivation,
  checkoutRecovery,
  trialConversion,
  priceLockIn,
  winback,
  dataRetention,
  nurture,
  customerOnboarding,
  customerGrowth,
  customerAnniversary,
  annualRenewal,
  npsFollowup,
  referralSignup,
  referralReward,
  monthlyUpdate,
  atRisk,
  cardExpiring,
  dunning,
  cancellation,
  partners,
  partnerQuarterly,
];

/** The G1 and G9 steps, reused by sequences X (card_expiring) and S (at_risk) in growth.ts. */
export { G1_CARD_EXPIRING } from "./dunning";
export { G9_LOW_USAGE } from "./cancellation";

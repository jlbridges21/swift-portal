import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { cancellation } from "./cancellation";
import { customerGrowth } from "./customer-growth";
import { customerOnboarding } from "./customer-onboarding";
import { dataRetention } from "./data-retention";
import { dunning } from "./dunning";
import { nurture } from "./nurture";
import { partners } from "./partners";
import { priceLockIn } from "./price-lock-in";
import { trialActivation } from "./trial-activation";
import { trialConversion } from "./trial-conversion";
import { winback } from "./winback";

/** Every sequence, in lifecycle order (A, B, C, H right after win-back, D, E, F, G dunning, G cancellation, P). */
export const SEQUENCES: SequenceDefinition[] = [
  trialActivation,
  trialConversion,
  priceLockIn,
  winback,
  dataRetention,
  nurture,
  customerOnboarding,
  customerGrowth,
  dunning,
  cancellation,
  partners,
];

/**
 * Finished emails whose triggers ("card_expiring", "low_usage") have no SequenceKey yet.
 * Not part of SEQUENCES; the integrator can wrap each in its own sequence once the keys exist.
 */
export { G1_CARD_EXPIRING } from "./dunning";
export { G9_LOW_USAGE } from "./cancellation";

/**
 * Customer testimonials for the marketing site. Only add real quotes that the customer approved,
 * with their real name and business. Never write or paraphrase a quote. The homepage section stays
 * hidden while this list is empty, and Review/AggregateRating markup is never generated from it.
 */
export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "Owner, Gulf Coast Aerials" */
  role: string;
  /** e.g. "Real estate photographer, Pensacola, FL" */
  context?: string;
  /** Optional headshot under /public (square, at least 160px). */
  image?: string;
  /** Link to their website, with their permission. */
  url?: string;
};

export const TESTIMONIALS: readonly Testimonial[] = [];

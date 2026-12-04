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

// Real customer messages and posts the owner shared (Instagram, Sept to Nov 2026). Quotes keep the
// customer's own words; only capitalization and apostrophes are tidied.
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "My wife sent a test link to request a quote, this is badass! File transfer is only a small piece of what this program does.",
    name: "Jason Farrier",
    role: "Farrier Media Marketing",
    url: "https://www.instagram.com/farriermediamarketing/",
  },
  {
    quote: "This has been a great addition to the workflow. If you're a drone service provider this is worth checking out!",
    name: "Precise Vision Solutions",
    role: "Drone services",
    url: "https://www.instagram.com/precisevisionsolutions/",
  },
  {
    quote: "Dude, I'm loving this platform so far. My real estate guy is too.",
    name: "CV Drone and Photo",
    role: "Drone and photo",
    url: "https://www.instagram.com/cvdroneandphoto/",
  },
];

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
  /** Business name shown after `role`; when set, it carries the `url` link instead of the name. */
  business?: string;
  /** Their `url` is a ShootPortal website: featured cards invite visitors to look at it. */
  siteBuiltWithShootPortal?: boolean;
  /** Review headline, for reviews posted with one (G2). */
  headline?: string;
  /** Star rating out of 5, for reviews posted on a review site. */
  rating?: number;
  /** Where the review was posted, so visitors can check it. Shown as a "Read the full review" link. */
  source?: { name: string; url: string };
  /**
   * Verbatim sentences from the same review for pages about one topic. The excerpt is shown in place
   * of `quote` when a page asks for it; it is never reworded.
   */
  excerpts?: Partial<Record<TestimonialExcerpt, string>>;
};

export type TestimonialExcerpt = "pricing" | "delivery" | "website";

// Real customer reviews, messages and posts the owner shared (G2 and Instagram, Sept to Dec 2026). Quotes keep the
// customer's own words; only capitalization and apostrophes are tidied.
// The first entry with a `source` is the featured review: it leads every testimonial section.
export const TESTIMONIALS: readonly Testimonial[] = [
  // G2 review, 5/5, posted 2026-12-07. The owner confirmed it was not incentivized (G2's
  // "Incentivized" tag was a misclick: no payment, gift or credit was offered). Brenden approved
  // "Brenden B." with his business name and a link to his site, which is built with ShootPortal.
  {
    headline: "Super Reasonable Pricing, Unmatched Support, and a Smooth UI",
    quote:
      "The UI really takes care of 90% the things you need to run a successful drone business so you can fly and talk with clients. The support is unmatched and the pricing is SUPER reasonable.",
    name: "Brenden B.",
    role: "Owner",
    business: "Elevated Exposures LLC",
    url: "https://elevatedexposuresllc.com",
    siteBuiltWithShootPortal: true,
    rating: 5,
    source: { name: "G2", url: "https://www.g2.com/products/shootportal/reviews" },
    excerpts: {
      pricing: "The support is unmatched and the pricing is SUPER reasonable.",
      delivery:
        "When using Dropbox, I couldn't brand anything and was limited by Dropbox's UI and overall look. Now I can brand my deliverables with my own logo and provide a more professional feeling experience.",
      website:
        "Everything has been an improvement on what I was already using. The performance is faster and smoother than my GoDaddy website building I was using previously.",
    },
  },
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

/** The featured review (the first with a source), if any. */
export const FEATURED_REVIEW: Testimonial | undefined = TESTIMONIALS.find((t) => t.source);

/** The words to show for a testimonial: the requested excerpt when it has one, else the main quote. */
export function testimonialText(t: Testimonial, excerpt?: TestimonialExcerpt): string {
  return (excerpt && t.excerpts?.[excerpt]) || t.quote;
}

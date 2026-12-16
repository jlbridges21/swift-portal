"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { Button } from "@/components/ui/button";
import { BrandProvider } from "@/components/brand/brand-provider";
import { SafeBrandImage } from "@/components/partner/safe-brand-image";
import { PartnerLandingPhoto } from "@/components/partner/partner-landing-photo";
import { PLATFORM_BUSINESS_DEFAULTS, type PortalBrand } from "@/lib/portal-brand";
import { PORTAL_LOGO_SIZE } from "@/lib/brand-logo-size";
import { FALLBACK_TRIAL_DAYS } from "@/lib/plan-catalog";
import type { PriceFacts } from "@/lib/product-facts";
import type { ResolvedPartnerLandingContent } from "@/lib/partner-landing-resolve";

/** ShootPortal chrome for partner landings — client-safe (no host/headers). */
function shootPortalBrand(): PortalBrand {
  const b = PLATFORM_BUSINESS_DEFAULTS;
  return {
    name: b.businessName,
    portalName: b.portalName,
    logoUrl: b.logoUrl,
    logoSizePx: PORTAL_LOGO_SIZE.default,
    primaryColor: b.brandPrimaryColor,
    accentColor: b.brandAccentColor,
    websiteUrl: b.websiteUrl,
    contactEmail: b.primaryContactEmail,
    phoneNumber: b.phoneNumber,
    adminDisplayName: b.adminDisplayName,
    supportEmail: b.supportEmail,
    addressLine1: b.addressLine1,
    addressLine2: b.addressLine2,
    city: b.city,
    state: b.state,
    postalCode: b.postalCode,
    country: b.country,
    legalName: b.legalName,
    tagline: b.tagline,
    faviconUrl: b.faviconUrl,
    emailLogoUrl: b.emailLogoUrl,
    termsUrl: b.termsUrl,
    privacyUrl: b.privacyUrl,
    preliminaryDisclaimer: "",
  };
}

type Props = {
  content: ResolvedPartnerLandingContent;
  /** Live plan price. Null in the editor preview, where the price card shows no numbers. */
  price?: PriceFacts | null;
};

const CARDS = [
  {
    title: "Get found",
    body: "A business website built from your services, plus a page for each town you serve, so people searching nearby can find you. Clients send requests and see your prices.",
    src: "/solutions/growth/site-city.webp",
    width: 2400,
    height: 1500,
    position: "object-center",
  },
  {
    title: "Run every shoot",
    body: "A calendar that adds your shoots to Google or Outlook and blocks your busy times, a clear stage for every job, and client emails that send on their own.",
    src: "/solutions/screens/projects.webp",
    width: 1920,
    height: 1200,
    position: "object-left-top",
  },
  {
    title: "Deliver and get paid",
    body: "Clients download from a portal with your logo and pay by card straight to your Stripe account. Downloads can stay locked until the balance is paid.",
    src: "/solutions/client-portal/client-portal-desktop.webp",
    width: 2400,
    height: 1500,
    position: "object-left-top",
  },
] as const;

const STEPS = [
  {
    title: "Add your services and prices",
    body: "Setup builds your website, town pages and request form from what you sell.",
  },
  {
    title: "You schedule the shoot",
    body: "Clients send a request and approve your estimate. You pick the time, or turn on self-booking if you want it.",
  },
  {
    title: "Upload, deliver, get paid",
    body: "The client gets an email with their photos and a payment link.",
  },
] as const;

const FAQS = [
  {
    q: "Do my clients need an account?",
    a: "No. The link in each project email opens their project in your portal, already signed in. They can approve, pay, download and message you from there.",
  },
  {
    q: "Can clients book my calendar without me?",
    a: "Only if you want them to. Clients can send a request while you choose the time, or you can let them pick from open times you control, with your working hours, buffers and drive time built in. You can switch this on or off anytime.",
  },
  {
    q: "Does ShootPortal take a cut of what clients pay?",
    a: "No. Clients pay through Stripe straight to your own account, and ShootPortal takes 0%. Stripe's standard processing fees apply.",
  },
  {
    q: "Can I use my own logo and domain?",
    a: "Yes. Your logo and colors appear on your portal, website, invoices and emails, and you can connect your own domain.",
  },
  {
    q: "What happens after the free trial?",
    a: "Pick monthly or annual billing to keep going. You don't need a card to start, and you can cancel anytime.",
  },
] as const;

function Reassurance({
  trialDays,
  className = "",
}: {
  trialDays: number;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted ${className}`}>
      {[`${trialDays} days free`, "No credit card", "Cancel anytime"].map((item) => (
        <li key={item} className="inline-flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PartnerLandingPublicView({ content, price = null }: Props) {
  const brand = shootPortalBrand();
  const trialDays = price?.trialDays && price.trialDays > 0 ? price.trialDays : FALLBACK_TRIAL_DAYS;
  const heading = { color: content.primaryColor };
  const accentButton = {
    backgroundColor: content.accentColor,
    color: content.accentForeground,
  };

  const cta = (className = "") => (
    <Link href="/signup" className={className}>
      <Button className="min-h-11 w-full px-6 hover:opacity-95" style={accentButton}>
        {content.ctaLabel}
      </Button>
    </Link>
  );

  const includes = [
    "Every feature",
    price?.unlimitedProjects ? "unlimited projects and clients" : null,
    price?.storageGb ? `${price.storageGb} GB of storage` : null,
    "no per-project fees",
  ].filter(Boolean) as string[];

  return (
    <BrandProvider brand={brand}>
      <MarketingShell>
        {/* Hero: one job, one button */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                {content.logoUrl ? (
                  <SafeBrandImage
                    src={content.logoUrl}
                    alt=""
                    className="h-10 max-w-[160px] object-contain object-left"
                  />
                ) : null}
                <p
                  className="text-sm font-semibold uppercase tracking-[0.18em]"
                  style={{ color: content.accentColor }}
                >
                  Recommended by {content.brandName}
                </p>
              </div>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl" style={heading}>
                {content.headline}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted">{content.subheadline}</p>
              {content.description ? (
                <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-foreground">
                  {content.description}
                </p>
              ) : null}
              <ul className="mt-6 space-y-2.5">
                {content.benefits.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-foreground">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: content.accentColor }}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {content.offerText ? (
                <p
                  className="mt-6 rounded-lg border bg-white px-4 py-3 text-sm text-heading"
                  style={{ borderColor: content.accentColor }}
                >
                  <strong>Your discount from {content.brandName}:</strong> {content.offerText} Applied
                  automatically when you subscribe.
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-3">{cta()}</div>
              <Reassurance trialDays={trialDays} className="mt-3 text-xs" />
            </div>
            <div>
              <PartnerLandingPhoto
                src={content.photoUrl}
                width={content.photoWidth}
                height={content.photoHeight}
                alt=""
              />
              {content.testimonialQuote ? (
                <figure className="mx-1 mt-5">
                  <blockquote className="text-base leading-relaxed text-foreground">
                    &ldquo;{content.testimonialQuote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-2 text-sm font-semibold" style={heading}>
                    {content.testimonialAttribution || content.brandName}
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </div>
        </section>

        {/* See the app */}
        <section className="border-y border-border bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight" style={heading}>
              Your whole business on one screen
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-muted">
              See new requests, upcoming shoots, unpaid invoices and messages the moment you log in.
              It works on your phone too.
            </p>
            <Image
              src="/solutions/shared/shootportal-desktop-mobile-transparent.webp"
              alt="The ShootPortal dashboard on a laptop and a project on a phone"
              width={1909}
              height={1146}
              sizes="(min-width: 1024px) 980px, 100vw"
              className="mx-auto mt-10 h-auto w-full max-w-[980px]"
            />
          </div>
        </section>

        {/* What you get */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight" style={heading}>
              Everything after &ldquo;Can you shoot this listing?&rdquo;
            </h2>
            <p className="mt-3 text-lg text-muted">One plan includes all of it. No add-ons to buy.</p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {CARDS.map((card) => (
                <div
                  key={card.title}
                  className="overflow-hidden rounded-2xl border border-border bg-white"
                >
                  <div className="aspect-[16/10] overflow-hidden border-b border-border bg-subtle">
                    <Image
                      src={card.src}
                      alt=""
                      width={card.width}
                      height={card.height}
                      sizes="(min-width: 768px) 360px, 100vw"
                      className={`h-full w-full object-cover ${card.position}`}
                    />
                  </div>
                  <div className="px-5 pb-6 pt-5">
                    <h3 className="text-lg font-bold" style={heading}>
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground">{card.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-y border-border bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight" style={heading}>
              Up and running in an afternoon
            </h2>
            <ol className="mt-9 grid gap-8 md:grid-cols-3">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full text-sm font-bold"
                    style={accentButton}
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold" style={heading}>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Price and questions */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight" style={heading}>
                One simple price
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-muted">
                {includes.length > 1
                  ? `${includes.slice(0, -1).join(", ")}, and ${includes.at(-1)}.`
                  : `${includes[0]}.`}
              </p>
              <div className="mt-6">
                {FAQS.map((faq, i) => (
                  <details key={faq.q} className="group border-b border-border py-4" open={i === 0}>
                    <summary
                      className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden"
                      style={heading}
                    >
                      {faq.q}
                      <span className="text-xl font-normal text-muted group-open:hidden" aria-hidden>
                        +
                      </span>
                      <span className="hidden text-xl font-normal text-muted group-open:inline" aria-hidden>
                        &minus;
                      </span>
                    </summary>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-foreground">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-white p-7">
              <p
                className="text-sm font-semibold uppercase tracking-[0.12em]"
                style={{ color: content.accentColor }}
              >
                ShootPortal
              </p>
              {price?.monthly ? (
                <>
                  <p className="mt-2.5" style={heading}>
                    <span className="text-5xl font-bold tracking-tight">{price.monthly}</span>
                    <span className="text-lg text-muted"> / month</span>
                  </p>
                  {price.annual && price.annual !== price.monthly ? (
                    <p className="mt-1 text-[15px] text-muted">or {price.annual} / month billed annually</p>
                  ) : null}
                </>
              ) : (
                <p className="mt-2.5 text-2xl font-bold" style={heading}>
                  One plan, every feature
                </p>
              )}
              {content.offerText ? (
                <p
                  className="mt-5 rounded-xl px-4 py-3 text-sm"
                  style={{
                    ...heading,
                    backgroundColor: `color-mix(in srgb, ${content.accentColor} 9%, transparent)`,
                  }}
                >
                  <strong>With {content.brandName}:</strong> {content.offerText}
                </p>
              ) : null}
              <div className="mt-6">{cta("block")}</div>
              <Reassurance trialDays={trialDays} className="mt-3 justify-center" />
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="border-t border-border bg-white py-16 text-center sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="flex items-center justify-center gap-3.5">
              {!content.photoIsDefault ? (
                <SafeBrandImage
                  src={content.photoUrl}
                  alt=""
                  className="h-14 w-14 rounded-full border-2 border-white object-cover ring-1 ring-border"
                />
              ) : null}
              {content.logoUrl ? (
                <SafeBrandImage
                  src={content.logoUrl}
                  alt=""
                  className="h-10 max-w-[160px] object-contain"
                />
              ) : null}
            </div>
            <h2 className="mt-5 text-3xl font-bold tracking-tight" style={heading}>
              Try what {content.brandName} recommends
            </h2>
            <p className="mt-3 text-lg text-muted">
              Set up your business in ShootPortal and book your next shoot through it.
            </p>
            <div className="mt-7 flex justify-center">{cta()}</div>
            <Reassurance trialDays={trialDays} className="mt-3 justify-center" />
          </div>
        </section>
      </MarketingShell>
    </BrandProvider>
  );
}

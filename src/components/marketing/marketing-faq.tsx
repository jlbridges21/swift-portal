import { faqNode } from "@/lib/marketing-jsonld";
import { jsonLdString } from "@/lib/blog/structured-data";
import { CLIENT_ACCESS_ANSWER } from "@/lib/product-facts";

const FAQ_ITEMS = [
  {
    q: "Who is ShootPortal for?",
    a: "Real estate photographers and drone pilots first, plus the videographers and small media teams who shoot for them. If your work is client jobs with a shoot, a delivery, and a payment, it fits.",
  },
  {
    q: "What does ShootPortal replace?",
    a: "Most businesses replace their website builder, booking or scheduling tool, client CRM and proposals, invoicing and payment links, photo gallery and file delivery, video review tool, and property website tool. Keep your accounting software.",
  },
  {
    q: "Do my clients need an account?",
    a: CLIENT_ACCESS_ANSWER,
  },
  {
    q: "Can I use my own branding?",
    a: "Yes. Your logo and colors appear on your website, client portal, property websites, invoices, and emails. You can connect your own domains (for example www.yourstudio.com for the website and portal.yourstudio.com for clients), send email from your own address, and turn off the ShootPortal credit.",
  },
  {
    q: "Does ShootPortal build my website?",
    a: "Yes. Setup creates a business website from your services and branding, in one of six designs, and it's live at your ShootPortal address right away. Add your portfolio, an FAQ, and a page for each city you serve. Edit it with a live preview and publish with one button.",
  },
  {
    q: "Will my website rank on Google?",
    a: "No tool can promise rankings. ShootPortal builds your site the way Google recommends: fast pages, a page per city you serve, structured data, and a sitemap. Bing and other IndexNow search engines are notified of changed pages within about 10 minutes, and once Search Console is connected your sitemap is resubmitted to Google when pages change. Connect Google Search Console and the SEO & Visibility dashboard shows which pages Google has indexed and what people searched to find you. Rankings take weeks and depend on your market.",
  },
  {
    q: "Can I move my existing website and domain?",
    a: "Yes. Connect your current domain and ShootPortal serves your new site on it. You can add up to 30 redirects so old page addresses (like /gallery or /book-now) keep working.",
  },
  {
    q: "Can I charge clients for property websites?",
    a: "Yes. ShootPortal builds a property website and a social media kit for every listing from your photos. Include them free, or set a price (the defaults are $49 and $29). The agent pays by card or adds it to the invoice, and the money goes to your Stripe account. ShootPortal takes no cut.",
  },
  {
    q: "How much does ShootPortal cost?",
    a: null,
  },
  {
    q: "Is there a free trial?",
    a: null,
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. There are no long term contracts.",
  },
  {
    q: "Does ShootPortal handle payments?",
    a: "Yes. Clients pay deposits and balances by card, Apple Pay or Google Pay, or ACH bank payment when your Stripe account supports it, straight to your own Stripe account. ShootPortal takes 0% of what clients pay. Payment links need no login, receipts go out automatically, and downloads can stay locked until the project is delivered (a full payment can move it there automatically).",
  },
  {
    q: "What happens to my media?",
    a: "Photos, video, tours and documents stay organized on each project. Clients download full-size (original), MLS-size (2048px) or ZIP files from your branded portal (files over 400 MB download on their own, outside the ZIP), and you can share a photo or folder with a link that can expire.",
  },
  {
    q: "How long does setup take?",
    a: "About 10 minutes. Sign up, add your logo and services, and your website, booking form, and client portal are live. Connect Stripe when you're ready to take payments. The ShootPortal Academy has short videos for every part of the app.",
  },
  {
    q: "Is there a mobile app?",
    a: "ShootPortal runs in the browser on any phone, tablet or computer. Your client portal also installs to a phone's Home Screen under your business name and icon. Owners and admins can turn on push notifications; clients get email and in-app notifications. There is no separate App Store download.",
  },
  {
    q: "Can my team use it, and can I pay them?",
    a: "Yes. Add photographers and editors with their own permissions, book shoots across your team, and turn on Team pay to work out what you owe each photographer with pay plans, statements and pay stub PDFs. ShootPortal doesn't send the money; export the totals for QuickBooks or Gusto.",
  },
  {
    q: "Can I see my revenue and numbers?",
    a: "Yes. The Command Center shows revenue against the prior period, projects, clients, your pipeline from new request to awaiting payment, projects by service, and revenue by day, week or month.",
  },
  {
    q: "Can I switch from Aryeo, HoneyBook or Pixieset?",
    a: "Yes. Import your past payments from a Stripe or spreadsheet CSV so your revenue history carries over, connect your existing domain, and add up to 30 redirects so old page addresses keep working. Keep your old tool until your open jobs are done.",
  },
  {
    q: "Is ShootPortal only for real estate photography?",
    a: "No. It works especially well for real estate media, but drone pilots, photographers, videographers, and other project based media businesses can use it too.",
  },
  {
    q: "Is a credit card required to start?",
    a: null,
  },
] as const;

function trialDaysPhrase(trialDaysLabel: string): string {
  const n = parseInt(trialDaysLabel, 10);
  if (!Number.isNaN(n) && n > 0) return `${n} days`;
  return trialDaysLabel.replace(/-day$/, " days");
}

export function MarketingFaq({
  only,
  trialDaysLabel,
  monthlyPriceLabel,
  annualPriceLabel,
  annualSavingsLabel,
}: {
  /** Show only these questions, in this order (FAQ schema matches what's shown). */
  only?: readonly string[];
  trialDaysLabel: string;
  monthlyPriceLabel: string;
  annualPriceLabel?: string;
  annualSavingsLabel?: string | null;
}) {
  const trialPhrase = trialDaysPhrase(trialDaysLabel);
  const trialDayPhrase = trialPhrase.replace(/ days$/, " day");
  const annualLabel = annualPriceLabel ?? monthlyPriceLabel;

  const all = FAQ_ITEMS.map((item) => {
    if (item.q === "How much does ShootPortal cost?") {
      const savingsNote = annualSavingsLabel ? ` ${annualSavingsLabel}.` : "";
      return {
        q: item.q,
        a: `One plan with the full feature set: ${monthlyPriceLabel} per month when billed monthly, or ${annualLabel} per month when billed annually.${savingsNote} Cancel anytime.`,
      };
    }
    if (item.q === "Is there a free trial?") {
      return {
        q: item.q,
        a: `Yes. You can try ShootPortal free for ${trialPhrase} with no credit card required.`,
      };
    }
    if (item.q === "Is a credit card required to start?") {
      return {
        q: item.q,
        a: `No. You can start your ${trialDayPhrase} trial without entering a credit card.`,
      };
    }
    return { q: item.q, a: item.a as string };
  });
  const items = only ? only.flatMap((q) => all.filter((i) => i.q === q)) : all;

  return (
    <div className="mx-auto max-w-3xl divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString({ "@context": "https://schema.org", ...faqNode(items.map((i) => ({ q: i.q, a: i.a }))) }) }} />
      {items.map((item) => (
        <details key={item.q} className="group px-5 py-4">
          <summary className="cursor-pointer list-none text-left text-base font-semibold text-[#0F172A] marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
            <span className="flex items-center justify-between gap-4">
              {item.q}
              <span className="text-[#4F46E5] transition group-open:rotate-45" aria-hidden>
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

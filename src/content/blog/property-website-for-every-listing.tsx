import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const NAR_2024 =
  "https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf";
const ARMLS_MEDIA = "https://armls.com/contact-information-in-media";

export const article: BlogArticle = {
  slug: "property-website-for-every-listing",
  title: "How can I build a property website for every listing I shoot?",
  seoTitle: "Property website for every listing: build it from the shoot",
  description:
    "NAR found 51% of buyers found their home online. Build each listing's site from the photos, video and tour you shot, with an unbranded switch for the MLS.",
  excerpt:
    "The easiest way to give every listing its own property website is to build it from the shoot itself: the delivered photos, video, tour link and floor plans, in a template, with the agent's branding saved and an unbranded switch for the MLS. Here is the workflow and what to check before you publish.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-20",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "property website for every listing",
  secondaryKeywords: [
    "single property website",
    "property website builder for photographers",
    "listing website for real estate photographers",
    "unbranded property website",
    "single property website for MLS",
    "real estate listing website template",
  ],
  readingMinutes: 4,
  cover: {
    variant: "layers",
    tint: "teal",
    label: "Quick Answer",
    alt: "Illustration of stacked website pages for property listings on a teal background",
  },
  quickAnswer: {
    heading: "How do I make a property website for every listing?",
    points: [
      <>
        <strong>Build it from the delivered media,</strong> not by re-uploading photos to a separate site builder.
      </>,
      <>
        <strong>Use a few fixed designs</strong> so each site takes minutes, not an hour of layout.
      </>,
      <>
        <strong>Save each agent&apos;s branding once</strong> and keep an unbranded switch for the MLS tour field.
      </>,
      <>
        <strong>Decide up front</strong> whether the site is included in the package or a paid add-on.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        To build a property website for every listing you shoot, make the website part of delivery: generate it from
        the same photos, video and tour link you deliver, in a ready-made design, with the agent&apos;s details filled
        in. If it is a separate project in a separate builder, you will skip it on busy weeks.
      </p>
      <p>
        It is worth doing. In NAR&apos;s 2024 Profile of Home Buyers and Sellers,{" "}
        <Ext href={NAR_2024}>51 percent of buyers found the home they bought online</Ext>, and 41 percent called
        photos very useful, ahead of detailed property information and floor plans. A property site puts all three on
        one link the agent can share anywhere.
      </p>
    </>
  ),
  sections: [
    {
      id: "workflow",
      title: "What is the fastest workflow for a site per listing?",
      tocLabel: "The workflow",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Collect the facts at booking",
                body: (
                  <p>
                    Address, price, beds, baths, square feet and the agent&apos;s contact details. An{" "}
                    <SiteLink href="/resources/real-estate-photography-order-form">order form for real estate shoots</SiteLink>{" "}
                    catches them before you arrive.
                  </p>
                ),
              },
              {
                title: "Shoot with the site in mind",
                body: <p>A strong front exterior for the hero, a short video and a floor plan if you offer one.</p>,
              },
              {
                title: "Pick a design and fill it from the delivery",
                body: <p>Gallery, video, tour link and floor plans come from the files you already delivered.</p>,
              },
              {
                title: "Proof the description and the status",
                body: <p>Check the price and wording with the agent, and set For Sale, Coming Soon or Pending.</p>,
              },
              {
                title: "Publish, then flip to unbranded if the MLS needs it",
                body: <p>Send the agent the link along with the photos.</p>,
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "mls",
      title: "Can a property website go in the MLS virtual tour field?",
      tocLabel: "MLS and unbranded",
      body: () => (
        <>
          <p>
            Usually only if it is unbranded. Many MLSs ban agent contact details inside listing media; ARMLS, for
            example, lists{" "}
            <Ext href={ARMLS_MEDIA}>agent or brokerage info when clicking a virtual tour link</Ext> as a common way
            members break its contact-information rule. Rules vary by MLS, so ask the agent to check theirs; this is not
            legal advice. The <SiteLink href="/glossary#branded-unbranded">branded vs unbranded</SiteLink> entry in our
            glossary explains the difference.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal build a property website for each listing?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            In ShootPortal the website lives on the project. Open the project&apos;s Marketing Kit, pick one of six
            designs (Modern, Luxury, Coastal, Architectural, Showcase or Editorial), and the site fills in from the
            project&apos;s approved photos, video, tour link and floor plans. You get nine sections to show, hide or
            reorder, and a status badge: For Sale, Coming Soon, Pending, Sold or For Lease.
          </p>
          <ul>
            <li>
              <strong>Publishing checks:</strong> it needs at least one approved photo, an address and a description
              you have reviewed. ShootPortal drafts the description; you edit it or confirm it.
            </li>
            <li>
              <strong>Agent branding</strong> is saved per agent. The Unbranded version switch hides the agent and
              brokerage details on the same site.
            </li>
            <li>
              <strong>Address:</strong> on your portal, or on your own listing domain, such as
              listings.yourbusiness.com/27-harbor-light-lane.
            </li>
            <li>
              <strong>Selling it:</strong> mark the website Included or a Paid add-on (default $49); the agent pays by
              card or adds it to the invoice.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the property website editor with six designs and a live preview.">
            <AppScreen view="property-website-editor" />
          </Figure>
          <ProductCallout
            title="Publish a property website from the photos you just delivered"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Six designs, the agent&apos;s branding saved, and an unbranded switch for the MLS. See{" "}
              <SiteLink href="/property-websites">property websites</SiteLink> for examples.
            </p>
          </ProductCallout>
          <Callout tone="note" title="Limits to know">
            <p>
              There is one link per site, so the branded and unbranded versions can&apos;t both be live at once. There
              is no lead form or map: visitors contact the agent by phone and email links.
            </p>
          </Callout>
          <p>
            To turn this into income, read{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            and our guide to{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">upselling real estate agents</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should the property website be free or an add-on?",
      answerText:
        "Either works. Including it makes your package stand out; selling it adds revenue on every listing. In ShootPortal you set it to Included or Paid add-on, and can change it per project.",
      answer: (
        <p>
          Either works. Including it makes your package stand out; selling it adds revenue on every listing. In
          ShootPortal you set it to Included or Paid add-on, and can change it per project.
        </p>
      ),
    },
    {
      question: "What happens to the site after the home sells?",
      answerText:
        "Set the status badge to Sold and leave it up as a portfolio piece for the agent, or unpublish it. In ShootPortal, deleting the project also unpublishes its site.",
      answer: (
        <p>
          Set the status badge to Sold and leave it up as a portfolio piece for the agent, or unpublish it. In
          ShootPortal, deleting the project also unpublishes its site.
        </p>
      ),
    },
    {
      question: "Do I need my own domain for property websites?",
      answerText:
        "No. ShootPortal sites work on your portal address. A listing domain such as listings.yourbusiness.com is optional and looks more professional on flyers.",
      answer: (
        <p>
          No. ShootPortal sites work on your portal address. A listing domain such as listings.yourbusiness.com is
          optional and looks more professional on flyers.
        </p>
      ),
    },
    {
      question: "Can I include a 3D tour?",
      answerText:
        "Yes, as a link. ShootPortal's tour section uses the tour link on the project, such as a Matterport or Kuula link. It doesn't create tours itself.",
      answer: (
        <p>
          Yes, as a link. ShootPortal&apos;s tour section uses the tour link on the project, such as a Matterport or
          Kuula link. It doesn&apos;t create tours itself.
        </p>
      ),
    },
  ],
  related: ["how-to-sell-property-websites-to-agents", "how-to-upsell-real-estate-agents", "white-label-photo-delivery"],
  cta: {
    title: "Give every listing its own website",
    body: "Pick a design, and the site fills in from the photos, video and tour you delivered, with the agent's branding or an unbranded MLS version.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

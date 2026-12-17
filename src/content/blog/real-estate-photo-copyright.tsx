import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";

const CO_PHOTOGRAPHERS = "https://www.copyright.gov/engage/photographers/";
const CO_CIRC30 = "https://www.copyright.gov/circs/circ30.pdf";
const CO_FEES = "https://www.copyright.gov/about/fees.html";
const CO_DMCA_DIRECTORY = "https://www.copyright.gov/dmca-directory/";
const CO_VHT = "https://www.copyright.gov/fair-use/summaries/vhtinc-zillowgroup-9thcir2019.pdf";
const USC_204 = "https://www.law.cornell.edu/uscode/text/17/204";
const USC_412 = "https://www.law.cornell.edu/uscode/text/17/412";
const NAR_785 =
  "https://www.nar.realtor/handbook-on-multiple-listing-policy/participants-rights-section-15-ownership-of-listing-and-listing-content-policy-statement-7-85";
const NAR_MLS_PHOTOS =
  "https://www.nar.realtor/ae/manage-your-association/association-policy/copyright-considerations-for-mls-photographs";

export const article: BlogArticle = {
  slug: "real-estate-photo-copyright",
  title: "Who owns real estate photos? Copyright and licensing for listing photographers",
  seoTitle: "Who Owns Real Estate Photos? Copyright for Photographers",
  description:
    "The photographer owns listing photos by default under U.S. copyright law; the agent gets a license. See what to put in your license and how to handle reuse.",
  excerpt:
    "Who owns listing photos, what the agent actually gets, what NAR's MLS policy says about photo rights, why reused photos on a relisted home cause most disputes, a license checklist with sample wording, and what to do when someone uses your photos without permission.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-20",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "who owns real estate photos copyright",
  secondaryKeywords: [
    "real estate photography copyright",
    "who owns listing photos",
    "can an agent use photos from previous listing",
    "real estate photo licensing",
    "mls photo copyright",
    "work made for hire photography",
    "real estate photography usage rights",
    "listing photos copyright infringement",
  ],
  readingMinutes: 9,
  cover: {
    variant: "layers",
    tint: "rose",
    label: "Copyright Guide",
    alt: "Illustration of stacked photo layers on a rose background, representing listing photo rights",
  },
  quickAnswer: {
    heading: "Who owns real estate listing photos?",
    points: [
      <>
        <strong>The photographer, by default.</strong> U.S. copyright belongs to the person who takes the photo unless
        it&apos;s a work made for hire.
      </>,
      <>
        <strong>The agent gets a license,</strong> meaning permission to use the photos for the uses you agreed, usually
        marketing one listing.
      </>,
      <>
        <strong>Ownership only moves in writing.</strong> A transfer of copyright needs a signed written document.
      </>,
      <>
        <strong>Most disputes are reuse:</strong> a new agent, a later relisting, a builder or the seller using photos
        that were licensed to someone else.
      </>,
      <>
        <strong>Put the scope in writing</strong> before the shoot, and register your best work if you want the strongest
        remedies.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The photographer owns the copyright in real estate listing photos by default, because U.S. law gives copyright to
        the person who takes the picture, and an independent photographer&apos;s listing photos are rarely a work made for
        hire. So on the question of who owns real estate photos copyright-wise, the agent usually holds a license to use
        them, not ownership, unless you sign a written transfer.
      </p>
      <p>
        That default is simple. The trouble starts when the photos travel: to the MLS, to portals, to the next agent who
        lists the same house, to the builder&apos;s website. This guide covers what the agent actually gets, what NAR&apos;s
        MLS policy says about photo rights, how to write a license that heads off arguments, and what to do when your
        photos show up somewhere they shouldn&apos;t.
      </p>
      <Callout tone="note" title="Not legal advice">
        <p>
          This is a plain-English summary based on U.S. Copyright Office guidance, the Copyright Act and NAR policy pages
          as of December 2026. State law, your contracts and your local MLS rules all matter. For a dispute or a contract
          you&apos;ll rely on, talk to an intellectual property attorney.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "default-owner",
      title: "Who owns real estate photos by default?",
      tocLabel: "The default owner",
      body: () => (
        <>
          <p>
            The U.S. Copyright Office&apos;s guide for <Ext href={CO_PHOTOGRAPHERS}>photographers</Ext> states the rule
            directly: the author and first copyright owner of a photograph is generally the person who takes it. Protection
            starts the moment the image is fixed, with no registration or notice needed. The agent who hired you, the
            seller who owns the house and the brokerage that pays the invoice do not own the photos just because they paid
            for the shoot.
          </p>
          <p>
            The exception is a work made for hire. According to the Copyright Office&apos;s{" "}
            <Ext href={CO_CIRC30}>Circular 30</Ext>, that happens in two situations:
          </p>
          <ul>
            <li>
              <strong>An employee creates the work as part of their job.</strong> If a <BlogLink slug="start-real-estate-media-company">media company</BlogLink> employs you on payroll
              and assigns you shoots, the company is the author and owns the photos.
            </li>
            <li>
              <strong>A commissioned work fits one of nine categories</strong> (such as a contribution to a collective work,
              part of an audiovisual work or a compilation) and both parties sign a written agreement that expressly calls it
              a work made for hire. Circular 30 says if any one of the four requirements is missing, it is not a work made
              for hire.
            </li>
          </ul>
          <p>
            Listing photos from an independent photographer don&apos;t fit neatly into those categories. NAR&apos;s own{" "}
            <Ext href={NAR_MLS_PHOTOS}>guidance on MLS photographs</Ext> calls the work-for-hire label uncertain for
            <BlogLink slug="photographer-contractor-agreement">independent contractors</BlogLink>, which is why its sample clause adds an assignment as a backup. In practice: if you run
            your own business, you own your photos unless you sign them away.
          </p>
        </>
      ),
    },
    {
      id: "what-agent-gets",
      title: "What does the agent actually get when they pay for photos?",
      tocLabel: "What the agent gets",
      body: () => (
        <>
          <p>
            The agent gets a license: your permission to use the photos in specific ways. A license can be broad or narrow,
            exclusive or not, time-limited or open-ended. If nothing is written down, courts can find an implied license from
            what both sides clearly intended, which for a listing shoot is almost always &quot;market this property for this
            listing.&quot; Writing it down removes the guessing.
          </p>
          <p>
            A full transfer is different. Under <Ext href={USC_204}>17 U.S.C. 204(a)</Ext>, a transfer of copyright
            ownership isn&apos;t valid unless it&apos;s in writing and signed by the owner or their authorized agent. A
            handshake, a paid invoice or a text message saying &quot;they&apos;re yours&quot; is not an assignment.
          </p>
          <ComparisonTable
            caption="License, assignment and work made for hire compared"
            columns={["", "License", "Assignment (transfer)", "Work made for hire"]}
            rows={[
              ["Who owns the copyright", "You keep it", "The buyer of the rights", "The employer or commissioning party, from the start"],
              ["Writing required?", "Best practice; exclusive licenses need a signed writing", "Yes, signed by you (17 U.S.C. 204)", "Yes for commissioned work, signed by both, plus one of nine categories"],
              ["Typical listing use", "Market one property for one listing", "Builders, brands or brokerages buying all rights", "Photographers on a media company's payroll"],
              ["Can you reuse the photos in your portfolio?", "Yes, unless you agreed otherwise", "Only if the assignment lets you", "No, unless the owner allows it"],
              ["Price", "Your standard shoot fee", "Usually a premium", "Your wage, if you're an employee"],
            ]}
            note={
              <>
                Sources: <Ext href={CO_CIRC30}>Copyright Office Circular 30</Ext> and{" "}
                <Ext href={USC_204}>17 U.S.C. 204</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            The glossary entry on a <SiteLink href="/glossary#usage-license">usage license</SiteLink> has the short
            version. If a client wants to own the photos outright, that&apos;s a legitimate request, but it&apos;s a
            different product, and it should carry a different price.
          </p>
        </>
      ),
    },
    {
      id: "mls-rules",
      title: "What do MLS rules say about listing photo copyright?",
      tocLabel: "MLS rules",
      body: () => (
        <>
          <p>
            NAR&apos;s Handbook on Multiple Listing Policy deals with this in{" "}
            <Ext href={NAR_785}>Policy Statement 7.85</Ext>, on ownership of listing content. The core idea: before a
            listing broker submits a listing to the MLS, the broker should own, or have authority to license, all of its
            content, photos included. The MLS can require participants to grant it a license to store, reproduce and
            distribute that content, but it can&apos;t require them to transfer ownership as a condition of participating.
          </p>
          <p>
            That puts the agent in the middle. To upload your photos, the agent needs enough rights from you to license them
            on to the MLS. NAR&apos;s <Ext href={NAR_MLS_PHOTOS}>copyright considerations page</Ext> says the participant
            usually gets those rights through a license, an assignment or a work-for-hire agreement, and that the
            photographer provision should always be in writing. It also suggests listing every actual and potential use up
            front, because going back to renegotiate later is awkward for everyone.
          </p>
          <p>
            For you, the practical step is to make your license cover the MLS and the portals it feeds, for that listing.
            Local MLS rules vary, so read your board&apos;s rules or ask an agent client for a copy. Some MLSs have their own
            photo requirements; the guide to <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> covers those.
          </p>
        </>
      ),
    },
    {
      id: "reuse",
      title: "Can an agent reuse listing photos for a new listing?",
      tocLabel: "Reuse and relistings",
      body: () => (
        <>
          <p>
            Only if the license allows it. Reuse is where most real estate copyright disputes start, and the common cases
            look like this:
          </p>
          <ul>
            <li>
              <strong>The listing expires and a new agent relists the house</strong> with the old photos copied from the MLS
              or Zillow. The new agent has no license from you.
            </li>
            <li>
              <strong>The home sells, then comes back on the market</strong> a few years later, and the old photos get
              pulled out again.
            </li>
            <li>
              <strong>A builder, property manager or seller</strong> uses the photos on their own site or a rental listing.
              The seller owns the house, not the pictures of it.
            </li>
            <li>
              <strong>A portal or vendor</strong> repurposes photos beyond the listing.
            </li>
          </ul>
          <p>
            That last case reached a federal appeals court. In <Ext href={CO_VHT}>VHT v. Zillow</Ext> (9th Cir. 2019),
            VHT, a large real estate photography studio, sued over listing photos Zillow had tagged and made searchable in
            its home-design section. The court rejected Zillow&apos;s fair use defense for that use, according to the
            Copyright Office&apos;s case summary. The lesson for small photographers: a license to market a listing does not
            stretch to every other use someone finds valuable.
          </p>
          <p>
            Reuse can cut the other way, too. After one of my shoots, an agent put another photographer&apos;s photos of the
            property on Zillow instead of mine and didn&apos;t tell me. I don&apos;t know what that photographer&apos;s
            license allowed, and that&apos;s the point: when nothing is written down, nobody knows, and everyone ends up
            guessing in an awkward email thread. A clear license, sent before the shoot, settles which photos the agent may
            use and for how long.
          </p>
        </>
      ),
    },
    {
      id: "license-checklist",
      title: "What should a real estate photography license say?",
      tocLabel: "License checklist",
      body: () => (
        <>
          <p>
            Put these terms in your service agreement or on every invoice, and get the agent to accept them before the
            shoot. The <BlogLink slug="photography-contract-template">photography contract template</BlogLink> walks through
            the rest of the agreement; this is the usage part.
          </p>
          <Steps
            items={[
              {
                title: "Name the licensee and the property",
                body: <>The agent (and their brokerage), and the one property address the photos show.</>,
              },
              {
                title: "List the permitted uses",
                body: (
                  <>
                    Marketing that property for sale or lease: MLS, the portals the MLS feeds, the brokerage and agent
                    websites, social media, print flyers and ads.
                  </>
                ),
              },
              {
                title: "Set the term",
                body: (
                  <>
                    For example, until the listing closes or is withdrawn, plus portfolio use by the agent for a set period
                    after closing.
                  </>
                ),
              },
              {
                title: "Say what's not included",
                body: (
                  <>
                    No transfer to other agents, sellers, buyers, builders or property managers; no use for future listings
                    of the same property; no resale or stock use. Extra uses are available for an added fee.
                  </>
                ),
              },
              {
                title: "Cover edits",
                body: (
                  <>
                    Whether the agent may crop, resize or add <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging</BlogLink>, and that edited versions are covered by the
                    same license.
                  </>
                ),
              },
              {
                title: "Keep your own rights",
                body: <>You keep the copyright and may use the photos in your portfolio and marketing.</>,
              },
            ]}
          />
          <p>Sample wording you can adapt (have an attorney review it for your state):</p>
          <DocumentCard eyebrow="Sample wording" title="Usage license for listing photos">
            <p>
              Photographer retains all copyright in the images. Upon payment in full, Photographer grants Client and
              Client&apos;s brokerage a non-exclusive, non-transferable license to use the images to market the property at
              [address] for sale or lease, including the MLS and the websites it feeds, brokerage and agent websites, social
              media, and print. The license ends when the listing closes, expires or is withdrawn. It does not cover use by
              other agents, the seller, builders or future listings of the property; contact Photographer to license those
              uses.
            </p>
          </DocumentCard>
          <p>
            Tying the license to &quot;payment in full&quot; matters: it means an unpaid invoice also means no license,
            which pairs well with holding downloads until you&apos;re paid. The guide to{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver photos</BlogLink>{" "}
            shows how photographers set that up.
          </p>
          <ProductCallout title="Get the license signed before the shoot, not after a dispute" href="/how-it-works">
            <p>
              Upload your agreement PDF to the project in ShootPortal, place the signature and date fields, and send it. The
              agent signs from a link with no account, and the signed copy, with a signature certificate page, is saved to
              the project&apos;s Files. ShootPortal doesn&apos;t provide contract templates, so bring your own wording.
            </p>
          </ProductCallout>
          <p>
            Agents see the signing request in their{" "}
            <SiteLink href="/photography-client-portal">client portal</SiteLink> next to the shoot, the invoice and the
            gallery, so the terms stay attached to the photos they cover.
          </p>
        </>
      ),
    },
    {
      id: "infringement",
      title: "What can you do if someone uses your real estate photos without permission?",
      tocLabel: "When photos are misused",
      body: () => (
        <>
          <p>Start polite and escalate only as far as you need to. Most reuse is ignorance, not theft.</p>
          <Steps
            items={[
              {
                title: "Document it",
                body: <>Screenshot the page with the URL and date, and save your original files with their metadata.</>,
              },
              {
                title: "Contact the user",
                body: (
                  <>
                    Explain that the photos were licensed for a different listing or agent, and offer a license for the new
                    use at your normal fee. Many agents simply didn&apos;t know and will pay or swap the photos.
                  </>
                ),
              },
              {
                title: "Send a takedown notice to the platform",
                body: (
                  <>
                    Websites and portals that host user content usually have a designated agent for copyright notices. The
                    Copyright Office keeps a <Ext href={CO_DMCA_DIRECTORY}>DMCA designated agent directory</Ext> where you
                    can look them up.
                  </>
                ),
              },
              {
                title: "Talk to an attorney before suing",
                body: (
                  <>
                    For U.S. works, you need a registration (or a refused application) before filing an infringement suit,
                    per the Copyright Office&apos;s <Ext href={CO_PHOTOGRAPHERS}>photographers page</Ext>.
                  </>
                ),
              },
            ]}
          />
          <h3>Should real estate photographers register their photos?</h3>
          <p>
            Registration is optional, but timing affects your remedies. Under <Ext href={USC_412}>17 U.S.C. 412</Ext>,
            statutory damages and attorney&apos;s fees generally aren&apos;t available for infringement that began before
            registration, unless you register within three months of first publication. Without them, you can usually
            recover only actual damages, which for one listing&apos;s photos may be close to your license fee.
          </p>
          <p>
            Group registration keeps the cost down. The Copyright Office lets you register up to 750 published photographs by
            the same author in one group application (GRPPH), and its <Ext href={CO_FEES}>fee schedule</Ext> lists $55 for
            that filing, against $45 for a Single Application and $65 for a Standard Application, as of December 16, 2026.
            Some photographers batch a quarter&apos;s best listings into one filing; most don&apos;t register every shoot.
          </p>
          <KeyTakeaways
            items={[
              <>You own your listing photos unless you&apos;re an employee or you signed them away in writing.</>,
              <>The agent gets a license; make it cover the MLS and portals for that one listing.</>,
              <>Most disputes are reuse by a new agent, a relisting, the seller or a builder. Say in writing that those need a new license.</>,
              <>Register your best work within three months of publication if you want statutory damages available.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does the seller own the listing photos of their house?",
      answerText:
        "No. Owning the house doesn't give the seller copyright in photos of it. The photographer owns them by default and licenses them to the agent. If the seller wants to use them, for example on a rental listing, they need a license from the photographer.",
      answer: (
        <p>
          No. Owning the house doesn&apos;t give the seller copyright in photos of it. The photographer owns them by default
          and licenses them to the agent. If the seller wants to use them, for example on a rental listing, they need a
          license from the photographer.
        </p>
      ),
    },
    {
      question: "Can a new listing agent use the previous agent's photos?",
      answerText:
        "Not without a license from the photographer. The original license usually covers one agent and one listing. The new agent should contact the photographer to license the photos or book a new shoot.",
      answer: (
        <p>
          Not without a license from the photographer. The original license usually covers one agent and one listing. The
          new agent should contact the photographer to license the photos or book a new shoot.
        </p>
      ),
    },
    {
      question: "Can I make my listing photos a work made for hire to keep agents happy?",
      answerText:
        "For an independent photographer it's uncertain whether listing photos can qualify, because commissioned works must fit one of nine categories and be agreed in a signed writing (Copyright Office Circular 30). If a client needs full ownership, a written assignment is the clearer tool. Ask an attorney.",
      answer: (
        <p>
          For an independent photographer it&apos;s uncertain whether listing photos can qualify, because commissioned
          works must fit one of nine categories and be agreed in a signed writing (
          <Ext href={CO_CIRC30}>Copyright Office Circular 30</Ext>). If a client needs full ownership, a written assignment
          is the clearer tool. Ask an attorney.
        </p>
      ),
    },
    {
      question: "Do I need to register copyright to own my photos?",
      answerText:
        "No. Copyright exists from the moment you take the photo. Registration is needed before you can sue for infringement of a U.S. work, and registering within three months of publication keeps statutory damages and attorney's fees available (17 U.S.C. 412).",
      answer: (
        <p>
          No. Copyright exists from the moment you take the photo. Registration is needed before you can sue for
          infringement of a U.S. work, and registering within three months of publication keeps statutory damages and
          attorney&apos;s fees available (<Ext href={USC_412}>17 U.S.C. 412</Ext>).
        </p>
      ),
    },
    {
      question: "Should I watermark listing photos to protect my copyright?",
      answerText:
        "Many MLSs restrict branding on listing photos, so check your MLS rules before watermarking delivered files, and agents rarely want them. Protect the photos with a written license instead, and keep previews and downloads controlled until the invoice is paid.",
      answer: (
        <p>
          Many MLSs restrict branding on listing photos, so check your MLS rules before watermarking delivered files, and agents rarely want them. Protect the photos with a
          written license instead, and keep previews and downloads controlled until the invoice is paid. The guide on{" "}
          <BlogLink slug="how-to-watermark-photos-for-clients">watermarking photos for clients</BlogLink> covers when a
          watermark does make sense.
        </p>
      ),
    },
  ],
  related: ["photography-contract-template", "mls-photo-rules", "get-paid-before-delivering-real-estate-photos"],
  cta: {
    title: "Put your license terms in front of every agent.",
    body: "Send each agent your own agreement PDF to e-sign from a link, keep the signed copy on the project, and deliver the photos in a branded gallery that can stay locked until the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const NAR_BUYERS_2024 =
  "https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf";
const COPYRIGHT_CIRC1 = "https://www.copyright.gov/circs/circ01.pdf";
const COPYRIGHT_FAQ = "https://www.copyright.gov/help/faq/faq-general.html";

export const article: BlogArticle = {
  slug: "real-estate-photography-portfolio",
  title: "Real Estate Photography Portfolio: What to Include, Where to Host It and How to Get Booked",
  seoTitle: "Real Estate Photography Portfolio: What to Show Agents",
  description:
    "In NAR's 2024 buyer profile, photos topped the website features buyers found very useful (41%). Build a real estate photography portfolio agents book from.",
  excerpt:
    "How to build a real estate photography portfolio that gets agents to book: the 15 to 25 images to include, how to organize them, where to host the portfolio, permission to use client photos, how often to refresh it, and how to put a booking step right next to your work.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "real estate photography portfolio",
  secondaryKeywords: [
    "real estate photography portfolio examples",
    "how to build a real estate photography portfolio",
    "real estate photographer portfolio website",
    "how many photos in a photography portfolio",
    "can photographers use client photos in portfolio",
    "drone photography portfolio",
    "real estate portfolio without clients",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "rose",
    label: "Portfolio",
    alt: "Illustration of a grid of photo tiles on a rose background",
  },
  quickAnswer: {
    heading: "What makes a good real estate photography portfolio?",
    points: [
      <>
        <strong>15 to 25 of your best images,</strong> not everything you&apos;ve shot. One weak photo lowers the rest.
      </>,
      <>
        <strong>Range:</strong> exteriors, main rooms, an ordinary home made to look good, drone, twilight and a video if
        you sell them.
      </>,
      <>
        <strong>Host it on your own website,</strong> organized by service or property type, and share pieces on Google
        and Instagram.
      </>,
      <>
        <strong>Have permission in writing</strong> to show client work, and keep house numbers and personal items out.
      </>,
      <>
        <strong>Put a booking step next to the work,</strong> and refresh the set every few months.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A strong real estate photography portfolio is a tight set of 15 to 25 of your best listing images, covering
        exteriors, key rooms, drone and <BlogLink slug="twilight-real-estate-photography">twilight</BlogLink>, hosted on your own website with a booking button next to it. Agents
        judge you on it in under a minute, usually on a phone, so every image has to earn its place.
      </p>
      <p>
        Agents care because buyers care. In NAR&apos;s{" "}
        <Ext href={NAR_BUYERS_2024}>2024 Profile of Home Buyers and Sellers highlights</Ext>, photos topped the list of
        website features buyers found very useful (41 percent). Your portfolio is the agent&apos;s preview of what their
        listing will look like to those buyers. This guide covers what to include, how to organize and host it, the
        permission question, and how to turn a visitor into a booking.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-to-include",
      title: "What should a real estate photography portfolio include?",
      tocLabel: "What to include",
      body: () => (
        <>
          <p>
            Show agents the listings they actually have, not just the one mansion you shot. The most persuasive image in
            many portfolios is an average three-bedroom house that looks bright, straight and spacious, because that is
            the listing the agent is about to hand you.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Core images (12 to 18)",
                items: [
                  "2 or 3 hero front exteriors in good light",
                  "Kitchens and living rooms with straight verticals and clean windows",
                  "Primary bedroom and bathroom",
                  "At least one small or ordinary room made to look good",
                  "A backyard, pool or outdoor living space",
                ],
              },
              {
                title: "Services you sell (3 to 7)",
                items: [
                  "Drone: lot lines, water, views or neighborhood context",
                  "Twilight: one real or virtual dusk exterior",
                  <>Before and after for editing work such as <BlogLink slug="window-pull-photoshop">window pulls</BlogLink> or virtual staging</>,
                  "One embedded listing video or reel",
                  <>A <BlogLink slug="how-to-make-virtual-tour">3D tour</BlogLink> or floor plan, if you offer them</>,
                ],
              },
            ]}
          />
          <p>
            Leave out anything you don&apos;t want more of. If you show a wedding or a headshot, some agents will assume
            real estate is a side line. For the shooting technique behind each type of image, see our guide on{" "}
            <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "how-many",
      title: "How many photos should be in a real estate photography portfolio?",
      tocLabel: "How many photos",
      body: () => (
        <>
          <p>
            Aim for 15 to 25 on the main portfolio page. Fewer than about a dozen looks thin; more than 30 and visitors stop
            scrolling before they reach your best work. If you have more good images, put them on service or town pages
            rather than one long gallery.
          </p>
          <p>
            Edit ruthlessly. Lay your candidates side by side and cut any image with a crooked vertical, a color cast, a
            blown window or a cluttered counter. Agents notice the weakest image, not the average. If you are just starting
            and have no client work, shoot your own home, a friend&apos;s place and a few rentals or open houses (with the
            owner&apos;s and agent&apos;s permission) until you have 15 you are proud of. Still settling on what to call the
            business? Our list of{" "}
            <BlogLink slug="photography-business-name-ideas">photography business name ideas</BlogLink> covers that
            first.
          </p>
        </>
      ),
    },
    {
      id: "organize",
      title: "How should you organize your portfolio?",
      tocLabel: "Organizing it",
      body: () => (
        <>
          <p>
            Organize the way agents think about their listings. Pick one main structure and keep it simple.
          </p>
          <ComparisonTable
            caption="Three ways to organize a real estate photography portfolio"
            columns={["Organize by", "Example sections", "Works best when"]}
            rows={[
              ["Service", "Interiors, Exteriors, Aerial, Twilight, Video", "You sell several add-ons and want each to be seen"],
              ["Property type", <><BlogLink slug="luxury-real-estate-photography">Luxury</BlogLink>, Condos, Vacant and new construction, Commercial</>, "Your market mixes very different listings"],
              ["Town or area", "One gallery per town you serve", "You want local search traffic for each town"],
            ]}
          />
          <p>
            Lead with your strongest image, then alternate interiors and exteriors so the page has rhythm. Caption sparingly:
            the service and the town are enough. Never put a street address in a caption or file name.
          </p>
        </>
      ),
    },
    {
      id: "where-to-host",
      title: "Where should you host your real estate photography portfolio?",
      tocLabel: "Where to host it",
      body: () => (
        <>
          <ComparisonTable
            caption="Where to show your portfolio, and what each place is for"
            columns={["Where", "Role", "Watch out for"]}
            rows={[
              ["Your own website", "The main portfolio, next to services, prices and booking", "Slow pages from huge files; compress for the web"],
              ["Google Business Profile photos", "First impression in Maps and local search", "Only verified profiles show photos; use your own work"],
              ["Instagram", "Proof you're active, reels and before/after posts", "Agents may not click through to book; link your booking page"],
              ["A shared Drive or Dropbox folder", "Only as a stopgap", "Looks unfinished and has no way to book"],
            ]}
          />
          <p>
            Your website is the only place you control the order, the quality and the next step, so treat it as the home
            and everything else as a pointer to it. Our{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website builder</SiteLink> page
            shows how a portfolio page fits next to services and a Book a Shoot page. For the social side, see{" "}
            <BlogLink slug="instagram-for-real-estate-photographers">Instagram for real estate photographers</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "permission",
      title: "Can you use client photos in your portfolio?",
      tocLabel: "Permission to use photos",
      body: () => (
        <>
          <p>
            Usually yes, if your agreement says so. Under U.S. law, the U.S. Copyright Office&apos;s{" "}
            <Ext href={COPYRIGHT_CIRC1}>Copyright Basics (Circular 1)</Ext> says copyright initially belongs to the author
            who created the work, with an exception for works made for hire (employees, or certain commissioned works with
            a written work-for-hire agreement). Its <Ext href={COPYRIGHT_FAQ}>general FAQ</Ext> adds that a work is
            protected the moment it is created and fixed in a tangible form. A transfer of copyright generally must be in
            writing and signed.
          </p>
          <p>
            In practice, most listing photographers keep copyright and give the agent a{" "}
            <SiteLink href="/glossary#usage-license">usage license</SiteLink> to market the property. Put a line in your
            terms that you may show the images in your own portfolio and marketing, so nobody is surprised later.
          </p>
          <Callout tone="warning" title="Respect the homeowner, too">
            <p>
              Even when you own the images, keep house numbers, family photos, mail, medication, security panels and
              anything personal out of portfolio shots. Wait until the listing is active, and remove an image promptly if a
              seller or agent asks. This is general information, not legal advice; if you have signed a work-for-hire or
              exclusive agreement, read it before posting.
            </p>
          </Callout>
          <p>
            If you need wording for your terms, our{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink> guide covers usage and
            portfolio clauses.
          </p>
        </>
      ),
    },
    {
      id: "refresh",
      title: "How often should you update your portfolio?",
      tocLabel: "Refreshing it",
      body: () => (
        <>
          <p>
            Every two or three months, swap in your best recent work and drop the weakest images. Refresh sooner when you
            add a service (put the first good drone or twilight set up right away), when your style or editing improves, or
            when the season changes and summer exteriors look out of place in January.
          </p>
          <p>
            Keep a simple habit: after each delivery, star the one image you would put in your portfolio. At refresh time
            you already have a shortlist instead of digging through months of jobs.
          </p>
        </>
      ),
    },
    {
      id: "convert",
      title: "How do you turn portfolio visitors into bookings?",
      tocLabel: "Turning views into bookings",
      body: (ctx) => (
        <>
          <p>
            A portfolio that ends in a contact form leaves the agent to do the work. Put the next step right under the
            images:
          </p>
          <ul>
            <li>A clear button to book or request a shoot, repeated after each gallery.</li>
            <li>Your services with starting prices or an instant estimate, so agents know they can afford you.</li>
            <li>
              Two or three short testimonials from agents, with names and brokerages (see{" "}
              <BlogLink slug="how-to-get-reviews-from-real-estate-agents">how to get reviews from real estate agents</BlogLink>
              ).
            </li>
            <li>The towns you serve, so visitors know you cover their listing.</li>
          </ul>
          <p>
            Pricing in particular removes a reason to hesitate. When ShootPortal&apos;s founder started his own business on
            the Gulf Coast of Alabama, a free instant quote on his website was one of the things that set him apart.
          </p>
          <ProductCallout title="Build your portfolio from work you've already delivered">
            <p>
              In ShootPortal, delivered projects show up as portfolio suggestions. Choose the photos, publish, and they
              appear in your website&apos;s portfolio and on the matching town page, and property addresses and client
              names are never shown. The Book a Shoot page with an instant estimate sits on the same site.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen: Portfolio settings, where delivered projects are suggested for the website, each with an Add to Portfolio button (demo business).">
            <AppScreen view="portfolio-suggested" />
          </Figure>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Publish a portfolio from your last few deliveries"
            body={
              <>
                Pick your best delivered photos, publish them to your portfolio and town pages, and put a Book a
                Shoot page with an instant estimate right next to them.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many images should a real estate photography portfolio have?",
      answerText:
        "About 15 to 25 on the main page. That's enough to show range across exteriors, interiors, drone and twilight without making visitors scroll past weaker work. Extra good images can go on service or town pages.",
      answer: (
        <p>
          About 15 to 25 on the main page. That&apos;s enough to show range across exteriors, interiors, drone and twilight
          without making visitors scroll past weaker work. Extra good images can go on service or town pages.
        </p>
      ),
    },
    {
      question: "How do I build a real estate photography portfolio with no clients?",
      answerText:
        "Shoot your own home, friends' homes, short-term rentals and open houses, with the owner's and agent's permission. Some photographers offer a few discounted shoots to agents early on. Only show work you're proud of, even if that means fewer images.",
      answer: (
        <p>
          Shoot your own home, friends&apos; homes, short-term rentals and open houses, with the owner&apos;s and
          agent&apos;s permission. Some photographers offer a few discounted shoots to agents early on. Only show work
          you&apos;re proud of, even if that means fewer images.
        </p>
      ),
    },
    {
      question: "Do I need permission to put listing photos in my portfolio?",
      answerText:
        "If you own the copyright, which is the default for a photographer who isn't an employee and hasn't signed a work-for-hire or transfer agreement, you can generally show your work. Still, state it in your terms and keep personal details and addresses out. This isn't legal advice.",
      answer: (
        <p>
          If you own the copyright, which is the default for a photographer who isn&apos;t an employee and hasn&apos;t
          signed a work-for-hire or transfer agreement, you can generally show your work. Still, state it in your terms and
          keep personal details and addresses out. This isn&apos;t legal advice.
        </p>
      ),
    },
    {
      question: "Should my portfolio show the property address?",
      answerText:
        "No. Leave addresses out of captions, file names and image content. Agents care about the quality of the work, not where it was, and homeowners deserve privacy. Naming the town is enough.",
      answer: (
        <p>
          No. Leave addresses out of captions, file names and image content. Agents care about the quality of the work, not
          where it was, and homeowners deserve privacy. Naming the town is enough.
        </p>
      ),
    },
    {
      question: "Is Instagram enough as a portfolio?",
      answerText:
        "Not on its own. Instagram shows you're active, but you don't control the order, and visitors may never click through to book. Keep the main portfolio on your website and use Instagram to point people there.",
      answer: (
        <p>
          Not on its own. Instagram shows you&apos;re active, but you don&apos;t control the order, and visitors may never
          click through to book. Keep the main portfolio on your website and use Instagram to point people there.
        </p>
      ),
    },
  ],
  related: ["how-to-photograph-real-estate", "instagram-for-real-estate-photographers", "how-to-get-reviews-from-real-estate-agents"],
  cta: {
    title: "A portfolio that books shoots",
    body: "Publish your best delivered work to your website and town pages, with testimonials and a Book a Shoot page with an instant estimate.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

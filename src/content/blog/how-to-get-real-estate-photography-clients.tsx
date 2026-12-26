import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ChecklistCard, DocumentCard, FunnelDiagram } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AllInOnePlatform, AppScreen, TwoSidedScreens } from "@/components/blog/app-screen";

export const article: BlogArticle = {
  slug: "how-to-get-real-estate-photography-clients",
  title: "How to Get Real Estate Photography Clients: 15 Strategies That Work",
  seoTitle: "How to Get Real Estate Photography Clients: 15 Strategies",
  description:
    "How to get real estate photography clients: 15 proven strategies, from your website and town pages to office meetings, outreach scripts and agent retention.",
  excerpt:
    "Fifteen practical ways to win listing agents and keep them booking: a website that books, a page for every town you serve, Google reviews, office meetings, outreach that gets answered, and property websites that advertise your work.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-10-15",
  updatedAt: "2026-12-16",
  primaryKeyword: "how to get real estate photography clients",
  secondaryKeywords: [
    "real estate photography marketing",
    "find real estate agents to photograph for",
    "real estate photographer outreach email",
    "grow real estate photography business",
    "real estate photography website",
    "local seo for photographers",
    "service area pages",
    "property website for listings",
    "real estate photographer referrals",
  ],
  readingMinutes: 17,
  cover: {
    variant: "funnel",
    tint: "indigo",
    label: "15 Strategies",
    alt: "Illustration of a client acquisition funnel narrowing toward booked shoots on an indigo background",
  },
  quickAnswer: {
    heading: "The short answer",
    points: [
      <>
        <strong>To get real estate photography clients, be easy to find, easy to trust and easy to book,</strong> then
        make every job so smooth the agent never looks for anyone else.
      </>,
      <>
        <strong>Get found:</strong> a website with a focused portfolio and a Book a Shoot button, a page for every town
        you serve, and a Google Business Profile with steady reviews.
      </>,
      <>
        <strong>Get in front of agents:</strong> target active listing agents, ask for five minutes at brokerage office
        meetings, and send short outreach that mentions their actual listings.
      </>,
      <>
        <strong>Let your work sell for you:</strong> property websites and social posts with a &quot;Photography
        by&quot; credit put your name in front of every buyer, seller and agent who sees the listing.
      </>,
      <>
        <strong>Keep them:</strong> fast delivery, easy downloads, simple payment and marketing that makes the agent
        look good to their seller. Repeat agents and referrals are the cheapest growth there is.
      </>,
    ],
  },
  intro: (ctx) => (
    <>
      <p>
        Real estate photography has an unusual sales dynamic. Your clients are agents who list homes over and over, so
        one good relationship can mean dozens of shoots a year. But agents are busy, wary of unreliable vendors, and
        often already have a photographer they&apos;re reasonably happy with. Winning them is less about a clever ad
        and more about being the obvious, low-risk choice.
      </p>
      <p>
        This guide covers <strong>how to get real estate photography clients</strong> with 15 strategies, in the order
        an agent meets you: getting found, getting in front of agents, letting your work advertise you, and turning
        one booking into a long-term account. I&apos;m a real estate and drone photographer on the Gulf Coast, and
        these are the things that have actually brought me work, plus what I&apos;ve learned from photographers who do
        it at bigger volume.
      </p>
      <p>
        Several of them are much easier with the right platform. ShootPortal, our product, gives you a website that
        books shoots, a page for every town you serve, a branded portal where agents approve, pay and download without
        an account, and a property website for every listing
        {ctx.trialDays > 0 ? <>. You can try all of it free for {ctx.trialDays} days</> : null}. If you&apos;re still
        setting up the business itself, start with{" "}
        <BlogLink slug="how-to-start-real-estate-photography-business">how to start a real estate photography business</BlogLink>
        , then come back here.
      </p>
    </>
  ),
  sections: [
    {
      id: "client-journey",
      title: "How do real estate agents choose a photographer?",
      tocLabel: "How agents choose",
      body: () => (
        <>
          <p>
            Before the tactics, picture the path an agent takes from never having heard of you to booking you for every
            listing. Each strategy in this guide moves agents from one stage to the next.
          </p>
          <Figure caption="Conceptual diagram: a typical real estate photography client journey. Illustrative, not measured conversion data.">
            <FunnelDiagram
              stages={[
                { label: "Aware", detail: "Finds you in search, at an office meeting, or on a listing you shot" },
                { label: "Interested", detail: "Looks at your portfolio, services, prices and reviews" },
                { label: "First booking", detail: "Tries you on one listing, often a lower-risk one" },
                { label: "Repeat client", detail: "Books again because the first job was easy and on time" },
                { label: "Advocate", detail: "Refers teammates and mentions you in the office" },
              ]}
            />
          </Figure>
          <p>
            Most photographers pour their energy into the top of this funnel. In practice, the bottom stages are where
            the business gets built. An agent who books you once and has a smooth experience is far more likely to
            become a repeat client than a stranger is to become a first-time one.
          </p>
          <ComparisonTable
            caption="What the agent needs at each stage and which strategies help"
            columns={["Stage", "What the agent needs", "What you can do", "Strategies"]}
            rows={[
              ["Aware", "To know you exist and shoot in their town", "Town pages, Google Business Profile, office meetings, listings that credit you", "#3, #4, #7, #13"],
              ["Interested", "Proof of quality and a clear offer", "A focused portfolio, visible services and prices, reviews", "#1, #2, #5"],
              ["First booking", "Low risk and low effort to try", "Specific outreach, a Book a Shoot button with an instant price", "#2, #10, #11"],
              ["Repeat client", "Reliability, fast delivery, marketing that makes them look good", "Consistent turnaround, easy downloads, a listing marketing kit", "#12, #14"],
              ["Advocate", "A reason and an easy way to recommend you", "Ask for referrals; serve teammates well", "#8, #15"],
            ]}
          />
        </>
      ),
    },
    {
      id: "get-found",
      title: "Strategies 1 to 5: Get found by agents searching in your area",
      tocLabel: "1 to 5: Get found",
      body: (ctx) => (
        <>
          <h3>1. Build a portfolio that looks like the agent&apos;s listings</h3>
          <p>
            Agents scan a portfolio for one thing: &quot;Will my listings look like this?&quot; Show 20 to 30 of your
            best images, mostly from homes in the price range and style your target agents actually list. A portfolio
            full of <BlogLink slug="luxury-real-estate-photography">luxury homes</BlogLink> can make a mid-market agent assume you&apos;re out of their budget, and one heavy on
            twilights tells them nothing about your everyday interiors.
          </p>
          <p>
            Show the basics agents notice: straight verticals, bright and natural interiors, clean window views and a
            consistent edit. If you offer drone, video, <BlogLink slug="how-to-make-virtual-tour">3D tours</BlogLink> or floor plans, show one strong example of each, clearly
            labeled. Then keep it fresh. A portfolio that hasn&apos;t changed in a year tells agents you might not be
            busy, or might not be around.
          </p>

          <h3>2. Put it on a website that makes booking you easy</h3>
          <p>
            An agent who finds you should be able to see your work, your services and starting prices, where you work,
            and a way to request a shoot, all within a minute on a phone. The biggest upgrade most photographers can
            make is replacing &quot;Contact me for a quote&quot; with a real price on the spot.
          </p>
          <p>
            I learned this early. The thing that made agents call me wasn&apos;t my design; it was a free instant quote
            on my website. Agents don&apos;t want to wait a day to find out what a shoot costs. If you&apos;re still{" "}
            <BlogLink slug="photography-packages">building your packages</BlogLink>, our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            covers how to structure them, including travel fees.
          </p>
          <Figure caption="Real ShootPortal screens: a business website built in ShootPortal (left) and what an agent sees on a phone right after clicking Book a Shoot: the instant estimate, then book a time or request without scheduling (right). Demo business.">
            <TwoSidedScreens
              business="business-website"
              client="phone-booking-estimate"
              businessLabel="Your website"
              clientLabel="What the agent sees after Book a Shoot"
            />
          </Figure>
          <ProductCallout title="A website that books, built during setup">
            <p>
              ShootPortal builds your website from your services and branding in one of six designs, and it&apos;s live
              at your ShootPortal address right away; connect your own domain when you&apos;re ready. Book a Shoot opens
              your branded request form: the agent enters the property address, picks services from your catalog and
              sees a preliminary estimate the moment they submit, including the travel fee by driving distance. No
              account needed. See the designs on our{" "}
              <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> page.
            </p>
          </ProductCallout>
          <p>
            Scheduling is your choice. Some photographers let agents pick an open time on the spot; ShootPortal&apos;s
            Instant Booking can be optional or required, and it only shows times that fit your working hours, buffers,
            existing shoots, calendar busy times and the drive from your last shoot. Many photographers prefer to keep
            control of the day and offer up to three times, or propose one. Both work. What loses agents is silence.
          </p>

          <h3>3. Give every town you serve its own page</h3>
          <p>
            Agents search by town: &quot;real estate photographer Gulf Breeze,&quot; &quot;drone photography Orange
            Beach.&quot; One homepage that says &quot;serving the Gulf Coast&quot; won&apos;t show up for those. A
            useful page for each town you serve, with the services you sell there, local work, reviews, an FAQ and a way
            to book, gives you a real chance in every town, not just the one you live in.
          </p>
          <p>
            Building twenty of those by hand takes days, which is why most photographers never do it. In ShootPortal,
            you enter a ZIP code and a radius (10 to 100 miles), tick the towns from the U.S. Census list, and it
            publishes a page for each, up to 1,000. The copy comes from a written template library (no AI), mentions
            only services you sell, and pulls in your portfolio work from that town. A Service Areas page maps them all
            with the highways labeled.
          </p>
          <Figure caption="Real ShootPortal screen: a service area page for Orange Beach, AL, with its own headline, local copy and a Book a Shoot button. Demo business.">
            <AppScreen view="site-city" />
          </Figure>
          <p>
            Our full guide to{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>{" "}
            covers how to make town pages genuinely useful (and avoid the thin ones Google dislikes), plus Search
            Console and technical SEO.
          </p>

          <h3>4. Set up a Google Business Profile as a service-area business</h3>
          <p>
            When agents search for a photographer nearby, a <BlogLink slug="google-business-profile-for-photographers">Google Business Profile</BlogLink> is how you show up in the map
            results. You can{" "}
            <Ext href="https://support.google.com/business/answer/2911778">create or claim a profile</Ext> and verify
            it. Because you travel to clients, Google treats you as a service-area business. Its{" "}
            <Ext href="https://support.google.com/business/answer/9157481">service area guidance</Ext> says to remove
            your address if you don&apos;t serve customers there, and lets you list up to 20 service areas by city or
            postal code, ideally within about two hours&apos; drive.
          </p>
          <p>
            Follow Google&apos;s{" "}
            <Ext href="https://support.google.com/business/answer/3038177">guidelines for representing your business</Ext>
            : use your real business name without stuffing in keywords, and choose the most specific categories that
            describe what you do. Add photos from recent shoots every month so the profile looks active.
          </p>

          <h3>5. Ask for reviews the right way</h3>
          <p>
            Reviews help agents trust a photographer they haven&apos;t worked with. Google&apos;s{" "}
            <Ext href="https://support.google.com/business/answer/3474122">tips for getting more reviews</Ext>{" "}
            recommend sharing a review link or QR code and replying to reviews. The same page is clear that you
            can&apos;t offer incentives for reviews, so no discounts or freebies in exchange. Ask right after a smooth
            delivery, when the agent is happiest, with the direct link so it takes them a minute.
          </p>
          <p>
            Our guide on <BlogLink slug="how-to-get-reviews-from-real-estate-agents">how to get reviews from real estate agents</BlogLink> has five request scripts.
          </p>
          <p>
            ShootPortal&apos;s SEO &amp; Visibility dashboard has a step-by-step Google Business Profile setup guide and
            a place to save your review link, and it makes a QR code you can print for leave-behinds. Once you connect
            your Google account and verified profile, you can also edit the profile, reply to reviews, publish posts
            and photos, and see performance without leaving ShootPortal.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Be the photographer agents find in every town you serve"
            body="Publish a website with a Book a Shoot button and instant estimates, add a page for every town from your ZIP code, and connect Search Console to see what's getting found."
          />
        </>
      ),
    },
    {
      id: "agent-networking",
      title: "Strategies 6 to 9: Network with agents and brokerages",
      tocLabel: "6 to 9: Networking",
      body: () => (
        <>
          <h3>6. Target active listing agents, not all agents</h3>
          <p>
            Many licensed agents list only a few homes a year. A smaller group lists consistently, and those are the
            agents who need a reliable photographer. Look at current listings in your area and the brokerage sites that
            show agent listing counts, and build a short list of active listers. It&apos;s long-standing advice in the
            real estate photography community; PFRE&apos;s{" "}
            <Ext href="https://photographyforrealestate.net/how-to-connect-with-agent-clients-when-you-are-starting-out-in-real-estate-photography/">
              guide to connecting with agents when starting out
            </Ext>{" "}
            recommends targeting active listing agents and favoring in-person contact over advertising.
          </p>
          <p>
            Keep the list to 20 or 30 names. You want to know their listings, their brokerage and how they market
            homes, which is impossible with a list of 500.
          </p>

          <h3>7. Ask for five minutes at a brokerage office meeting</h3>
          <p>
            Many brokerages hold regular office or sales meetings, and managing brokers are often open to short, useful
            presentations. Ask for a slot, keep it to five or ten minutes, and teach rather than sell. PFRE has
            described this approach in{" "}
            <Ext href="https://photographyforrealestate.net/giving-a-presentation-on-real-estate-photography-to-an-office-of-agents/">
              its post on presenting to an office of agents
            </Ext>
            .
          </p>
          <DocumentCard eyebrow="Five-minute office talk outline" title="What makes a listing photo work on a phone">
            <p>
              <strong>Minute 1:</strong> who you are and the towns you shoot in. One sentence.
            </p>
            <p>
              <strong>Minutes 2 to 3:</strong> two before-and-after examples. A dark kitchen versus a bright one; a
              crooked exterior versus straight verticals.
            </p>
            <p>
              <strong>Minute 4:</strong> a five-item <BlogLink slug="how-to-prepare-home-for-real-estate-photos">prep list</BlogLink> sellers can follow the night before (lights on, counters
              cleared, cars out of the driveway, toilet lids down, blinds even).
            </p>
            <p>
              <strong>Minute 5:</strong> how to book you and what it costs. Leave a one-page handout with a QR code to
              your Book a Shoot page.
            </p>
          </DocumentCard>

          <h3>8. Build relationships with brokerages, not just agents</h3>
          <p>
            Managing brokers and team leads influence which vendors agents trust. A brokerage that knows you&apos;re
            reliable may recommend you to new agents, invite you back to train new hires, or put you on a preferred
            vendor list. Treat each brokerage as an account: learn who the active listers are, how they prefer to order,
            and what the office expects from listing media.
          </p>
          <p>
            See <BlogLink slug="how-to-pitch-real-estate-brokerages">how to pitch real estate brokerages</BlogLink> for a one-page outline.
          </p>

          <h3>9. Show up where agents already are</h3>
          <p>
            Open houses, local REALTOR&reg; association events and business networking groups are places where agents
            expect to meet vendors. Don&apos;t pitch at an open house that&apos;s busy with buyers; introduce yourself
            when it&apos;s quiet, compliment something specific about the listing, and leave a card or a postcard with
            one of your best images.
          </p>
          <p>
            Look beyond real estate events too. Some of my first agent clients came from golfers I got to know while
            working at a golf course. Agents are members of the same gyms,
            churches, clubs and kids&apos; sports teams as everyone else. Be known as the real estate photographer in
            the circles you&apos;re already in.
          </p>
        </>
      ),
    },
    {
      id: "outreach",
      title: "Strategies 10 and 11: Reach out personally, then follow up",
      tocLabel: "10 and 11: Outreach",
      body: () => (
        <>
          <h3>10. Send short, specific outreach</h3>
          <p>
            Cold outreach to agents gets ignored when it looks like a template. It gets read when it&apos;s obviously
            written for that agent. Reference one of their current listings, offer something concrete, and make it easy
            to say yes. Avoid big promises like &quot;sell your listings faster&quot;; you can&apos;t guarantee that, and
            agents know it.
          </p>
          <p>
            For six ready-to-adapt pitches and a follow-up schedule, see our <BlogLink slug="cold-email-templates-real-estate-agents">email templates for real estate agents</BlogLink>.
          </p>
          <Figure caption="Example outreach email. Adapt the details to the agent and your own offer.">
            <DocumentCard eyebrow="Example outreach email" title="Subject: Photos for your listings in Gulf Breeze">
              <p>Hi Jordan,</p>
              <p>
                I saw your new listing on Maple Street. It&apos;s a lovely home, and the backyard looks like it would
                photograph beautifully at golden hour.
              </p>
              <p>
                I&apos;m a local real estate photographer covering Gulf Breeze and Pensacola. I shoot interiors,
                exteriors and aerials, and I deliver MLS-size and full-resolution files through one link, usually by the
                next business day. You can see a price for your next listing on my site in about a minute.
              </p>
              <p>
                If you have another listing coming up, I&apos;d be glad to shoot it so you can see the difference for
                yourself. Recent work from Gulf Breeze is here: [link to your Gulf Breeze page].
              </p>
              <p>
                Thanks,
                <br />
                Alex Rivera
                <br />
                Rivera Listing Media, (555) 010-0100
              </p>
            </DocumentCard>
          </Figure>
          <p>
            Notice the link: it goes to the page for the agent&apos;s own town, with local work, not your homepage. Only
            promise the turnaround you can deliver every time. Some photographers offer a discounted first shoot to new
            agents; if you do, set clear limits on what&apos;s included and who qualifies, so the first job isn&apos;t a
            loss you can&apos;t sustain.
          </p>
          <p>
            For more on subject lines, length and follow-ups, see this guide on{" "}
            <Ext href="https://utobo.com/blog/how-to-send-cold-emails-that-get-replies">
              how to write cold emails that get replies
            </Ext>
            .
          </p>

          <h3>11. Follow up with something they can see</h3>
          <p>
            Most outreach needs a follow-up. A week or two later, send a second short note with something visual: a
            before-and-after of a room you shot, or a <BlogLink slug="photographer-marketing-flyer-templates">printed postcard</BlogLink> with a single strong image. A postcard showing
            your best image is a long-standing suggestion in the PFRE community because it gets the work in front of
            agents without another email. Two or three thoughtful touches is plenty. After that, move on and revisit in
            a few months.
          </p>
          <Callout tone="tip" title="Track every conversation">
            <p>
              Keep a record of which agents you&apos;ve contacted, when, and what they said. Outreach without notes turns
              into accidental repeat pitches. Our guide to{" "}
              <BlogLink slug="real-estate-photography-client-management">real estate photography client management</BlogLink>{" "}
              covers how to organize agent records.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "let-your-work-sell",
      title: "Strategies 12 and 13: Let every listing advertise you",
      tocLabel: "12 and 13: Listing marketing",
      body: () => (
        <>
          <h3>12. Use social media to show the work agents care about</h3>
          <p>
            Agents scroll social media like everyone else. Post your best listing images, short aerial or walkthrough
            clips, and practical tips like how to stage a kitchen counter for photos. Tag agents and brokerages when
            they&apos;re happy for you to, which puts your work in front of their audience too. Consistency matters more
            than volume.
          </p>
          <p>
            See <BlogLink slug="instagram-for-real-estate-photographers">Instagram for real estate photographers</BlogLink> for a profile checklist and DM scripts.
          </p>
          <p>
            Better still, put your photos in the agent&apos;s own feed. When you hand the agent ready-made Just Listed,
            Open House and Just Sold posts built from your images, they post your work to their audience for you.
          </p>

          <h3>13. Give every listing a property website that credits you</h3>
          <p>
            A single-property website gives the agent a polished link to share with buyers, and it can carry a
            &quot;Photography by&quot; credit with your business name in the footer and on the flyer. Every buyer,
            seller and agent who opens that link sees who shot the home. It&apos;s advertising placed in front of
            exactly the people who hire real estate photographers, and the agent is the one sharing it.
          </p>
          <Figure caption="Real ShootPortal screens: the property website editor on your side (one of six designs), and the finished listing site on a buyer's phone, built from the photos you delivered. Demo business.">
            <TwoSidedScreens business="property-website-editor" client="phone-property-website" />
          </Figure>
          <p>
            In ShootPortal, every delivered listing can become a property website in one of six designs (Modern, Luxury,
            Coastal, Architectural, Showcase, Editorial), built from the project&apos;s photos, video and tours. It has
            status labels from Coming Soon to Sold, an unbranded switch for MLS use, and a view count in the editor. The Social Media Kit adds five posts, three Stories, a carousel of up to ten slides and a print
            flyer with a QR code. Include them free or sell them; the money goes to your Stripe account. Our guide on{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            covers pricing and the pitch, and the <SiteLink href="/property-websites">property websites</SiteLink> page
            shows live examples.
          </p>
        </>
      ),
    },
    {
      id: "retention",
      title: "Strategies 14 and 15: Keep agents booking and referring",
      tocLabel: "14 and 15: Retention",
      body: (ctx) => (
        <>
          <p>
            Strategies 1 to 13 earn the first booking. Whether there&apos;s a second one depends on everything between
            the agent&apos;s request and the moment the photos go live: how fast you confirm, how clearly you price,
            whether the shoot time is settled without five texts, and how easy the files are to get. Agents rarely tell
            you they found that part clumsy. They just book someone else next time.
          </p>
          <p>
            Something I didn&apos;t expect: agents complimented my process more than my photos.
            Good photos get you considered. An easy process gets you rebooked.
          </p>

          <h3>14. Make every job easy, and the next one easier</h3>
          <ul>
            <li>
              <strong>Confirm fast.</strong> An instant estimate and a clear next step for scheduling beat a reply the
              next morning.
            </li>
            <li>
              <strong>Deliver on time, every time.</strong> The listing can&apos;t go live without photos, so turnaround
              is often what agents notice most.
            </li>
            <li>
              <strong>Make downloads painless.</strong> <BlogLink slug="mls-photo-size-requirements">MLS-size</BlogLink> and full-resolution files, one at a time or all at once,
              on a link that works on a phone, with no account to create.
            </li>
            <li>
              <strong>Make payment one tap.</strong> A payment link in the same place as the photos, not a separate
              invoice email.
            </li>
            <li>
              <strong>Remember their preferences.</strong> Their usual package, whether they want <BlogLink slug="twilight-real-estate-photography">twilights</BlogLink> on luxury
              listings, how they share lockbox codes. Keep it on their client record so you never ask twice.
            </li>
            <li>
              <strong>Make the agent look good to their seller.</strong> The agent&apos;s real client is the seller,
              who judges them on how hard they market the home. Photos plus a property website, posts and a flyer help
              the agent win their next listing, and they remember who did that.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: Marketing Kit settings, offering agents a Property Website and Social Media Kit, each set to Included or Paid. Demo business.">
            <AppScreen view="marketing-kit-tab" />
          </Figure>

          <h3>15. Ask for referrals inside the office</h3>
          <p>
            Agents talk to each other constantly, especially within a team or brokerage. When an agent tells you
            they&apos;re happy, ask directly whether anyone on their team could use a photographer. Serving one member
            of a team well is often the easiest route to the rest of it. A short check-in after delivery (&quot;Did the
            photos work for the launch?&quot;) catches problems early and opens the door to that ask.
          </p>

          <h3>What a repeat-agent workflow looks like in ShootPortal</h3>
          <p>
            ShootPortal is built to win agents and keep them. Here is how the second, tenth and fiftieth listing for
            the same agent works:
          </p>
          <ul>
            <li>
              <strong>Booking is the same every time.</strong> The agent requests the next listing from your Book a
              Shoot form, picks a package, and sees the estimate right away, with travel priced by driving distance.
              They pick an open time with Instant Booking if you use it, choose from times you offer, or approve the one
              you propose. The shoot lands on your calendar and is sent to Google Calendar or Outlook, with the
              drive between shoots shown.
            </li>
            <li>
              <strong>You remember what they like.</strong> Their client record keeps notes, the full message history
              and every project, so when a home they listed before comes back, you can see what you shot.
            </li>
            <li>
              <strong>No accounts, ever.</strong> The link in each project email opens their project in your branded
              portal already signed in, where they approve, pay and download. Share links let a transaction coordinator
              or co-listing agent get the files too.
            </li>
            <li>
              <strong>Payment doesn&apos;t become a conversation.</strong> The agent pays by card, wallet or optional
              bank transfer, straight to your Stripe account, and downloads can wait until the balance is paid.
              ShootPortal takes 0% of client payments.
            </li>
            <li>
              <strong>Their marketing is ready when the photos are.</strong> The property website and Social Media Kit
              reuse the agent&apos;s saved branding, so every listing looks on-brand for them without an extra request.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen: an agent's view of a listing in the client portal, from estimate to shoot, media, payment and files (sample client data).">
            <ProductPreview view="client-portal" />
          </Figure>
          <AllInOnePlatform intro="From the website and town pages that win the agent to the marketing kit that keeps them, every part of a real estate photography business is in one plan." />
          <p>
            The relationship itself (the office talk, the check-in call, the referral ask) is still yours. ShootPortal
            just takes the admin out of the way so you have time for it. See how the pieces connect on the{" "}
            <SiteLink href="/how-it-works">How it works</SiteLink> page, or how a request turns into a confirmed shoot
            on the <SiteLink href="/photography-booking-software">booking software</SiteLink> page.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Win more agents, and give them every reason to rebook"
            body={
              <>
                Publish a website with Book a Shoot and a page for every town you serve, deliver MLS-ready files agents
                grab from a phone without an account, and hand them a property website that credits your work. Try it on
                your next listing.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "thirty-day-plan",
      title: "Where to start: a 30-day plan to get your first (or next) ten agents",
      tocLabel: "30-day plan",
      body: () => (
        <>
          <p>
            You don&apos;t need all 15 strategies at once. Fix the foundations, pick two or three channels you can keep
            up, and put real effort into retention, since it makes every other effort pay off longer.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Week 1: be findable",
                items: [
                  "Cut your portfolio to 20 to 30 images that match your target agents",
                  "Put a Book a Shoot button and a visible price on your website",
                  "Publish a page for each town you want work in",
                  "Claim your Google Business Profile as a service-area business",
                ],
              },
              {
                title: "Weeks 2 and 3: get in front of agents",
                items: [
                  "Build a list of 20 to 30 active listing agents",
                  "Ask two brokerages for five minutes at an office meeting",
                  "Send five specific outreach emails a week, linking their town's page",
                  "Follow up once with a before-and-after or a postcard",
                ],
              },
              {
                title: "Week 4 and beyond: keep them",
                items: [
                  "Send a review link with every delivery",
                  "Offer a property website on every listing, included or paid",
                  "Check in after each delivery and ask happy agents for a referral",
                  "Note where every new agent came from, and do more of what works",
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "mistakes",
      title: "Mistakes that cost real estate photographers clients",
      tocLabel: "Mistakes to avoid",
      body: () => (
        <>
          <ul>
            <li>
              <strong>&quot;Contact me for pricing.&quot;</strong> Agents compare photographers in minutes. Hidden
              prices send them to the one who shows a number.
            </li>
            <li>
              <strong>A website that only talks about your home town.</strong> Agents in the next town over can&apos;t
              find you.
            </li>
            <li>
              <strong>Mass outreach.</strong> A hundred identical emails get fewer replies than ten specific ones.
            </li>
            <li>
              <strong>Competing only on price.</strong> The cheapest photographer gets the agents who leave for someone
              cheaper. Compete on reliability and ease.
            </li>
            <li>
              <strong>Slow or messy delivery.</strong> A cloud folder link, a separate invoice and a text with the
              password is three chances to annoy a busy agent.
            </li>
            <li>
              <strong>Promising results you can&apos;t control.</strong> &quot;Sell faster&quot; and &quot;more
              showings&quot; make agents trust you less, not more.
            </li>
            <li>
              <strong>Never asking for reviews or referrals.</strong> Happy agents rarely volunteer either. Ask.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "putting-it-together",
      title: "How to get real estate photography clients: the summary",
      tocLabel: "Summary",
      body: () => (
        <>
          <KeyTakeaways
            items={[
              "Show a portfolio that matches the listings your target agents actually have.",
              "A website with a Book a Shoot button and an instant price turns interest into first bookings.",
              "A useful page for every town you serve helps agents in those towns find you.",
              "Set up a service-area Google Business Profile and ask for reviews without incentives.",
              "Focus on active listing agents and meet them in person where you can.",
              "Keep outreach short, specific and free of promises you can't guarantee.",
              "Property websites with your credit advertise you to every buyer and agent who views the listing.",
              "Fast delivery, no client accounts, easy payment and marketing that makes agents look good turn first jobs into long-term clients.",
            ]}
          />
          <p>
            Building your site? Compare the options in our{" "}
            <BlogLink slug="best-website-builder-for-real-estate-photographers">
              best website builder for real estate photographers
            </BlogLink>{" "}
            guide. Looking at tools that track agents and leads? See our guide to the{" "}
            <BlogLink slug="best-photography-crm-software">best CRM for real estate photographers</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How do real estate photographers get clients?",
      answerText:
        "Most combine three things: being easy to find (a website with a Book a Shoot button, a page for each town they serve, and a Google Business Profile with reviews), meeting active listing agents in person and through specific outreach, and keeping every agent they win with fast delivery and easy booking. Repeat agents and referrals become most of the work over time.",
      answer: (
        <p>
          Most combine three things: being easy to find (a website with a Book a Shoot button, a page for each town they
          serve, and a Google Business Profile with reviews), meeting active listing agents in person and through
          specific outreach, and keeping every agent they win with fast delivery and easy booking. Repeat agents and
          referrals become most of the work over time.
        </p>
      ),
    },
    {
      question: "How do I find real estate agents to photograph for?",
      answerText:
        "Look at current listings in the towns you serve and note which agents list regularly. Build a short list of 20 to 30 active listing agents, then reach them through brokerage office meetings, open houses, association events and short outreach that mentions their actual listings.",
      answer: (
        <p>
          Look at current listings in the towns you serve and note which agents list regularly. Build a short list of 20
          to 30 active listing agents, then reach them through brokerage office meetings, open houses, association
          events and short outreach that mentions their actual listings.
        </p>
      ),
    },
    {
      question: "Should I offer a free shoot to get new agents?",
      answerText:
        "Some photographers offer a discounted or free first shoot so an agent can try them with low risk. If you do, set clear limits on what's included and who qualifies, so you aren't taking on unpaid work you can't sustain.",
      answer: (
        <p>
          Some photographers offer a discounted or free first shoot so an agent can try them with low risk. If you do,
          set clear limits on what&apos;s included and who qualifies, so you aren&apos;t taking on unpaid work you
          can&apos;t sustain.
        </p>
      ),
    },
    {
      question: "Can I give discounts in exchange for Google reviews?",
      answerText:
        "No. Google's review guidance says incentives for reviews are prohibited. Share a direct review link or QR code right after a successful delivery and reply to the reviews you receive.",
      answer: (
        <p>
          No. Google&apos;s review guidance says incentives for reviews are prohibited. Share a direct review link or QR
          code right after a successful delivery and reply to the reviews you receive.
        </p>
      ),
    },
    {
      question: "Do service area pages help real estate photographers get clients?",
      answerText:
        "They help agents in each town find you, because agents search by town. A useful page per town, with the services you sell there, local work, reviews and a way to book, gives you a chance in every town you serve. No one can guarantee rankings, and thin copy-and-paste pages don't help.",
      answer: (
        <p>
          They help agents in each town find you, because agents search by town. A useful page per town, with the
          services you sell there, local work, reviews and a way to book, gives you a chance in every town you serve. No
          one can guarantee rankings, and thin copy-and-paste pages don&apos;t help.
        </p>
      ),
    },
    {
      question: "What makes agents keep booking the same photographer?",
      answerText:
        "Reliability and ease. Agents rebook photographers who confirm quickly, show up on time, deliver MLS-ready and full-resolution files fast in one place, remember their preferences, make payment simple, and help them market the listing with ready-made posts and a property website.",
      answer: (
        <p>
          Reliability and ease. Agents rebook photographers who confirm quickly, show up on time, deliver MLS-ready and
          full-resolution files fast in one place, remember their preferences, make payment simple, and help them market
          the listing with ready-made posts and a property website.
        </p>
      ),
    },
    {
      question: "Do property websites help real estate photographers get more clients?",
      answerText:
        "They can. A property website gives the agent a polished link to share, and an optional Photography by credit shows your business name to every buyer, seller and agent who views it. In ShootPortal, property websites are built from the photos you deliver, and you can include them free or sell them to the agent.",
      answer: (
        <p>
          They can. A property website gives the agent a polished link to share, and an optional &quot;Photography
          by&quot; credit shows your business name to every buyer, seller and agent who views it. In ShootPortal,
          property websites are built from the photos you deliver, and you can include them free or sell them to the
          agent.
        </p>
      ),
    },
    {
      question: "Do my clients need an account to book or pay?",
      answerText:
        "Not in ShootPortal. Clients never create an account or a password. The link in each project email opens their project in your branded portal, already signed in, where they approve, pay, download and comment on videos. Payment links work without a login too.",
      answer: (
        <p>
          Not in ShootPortal. Clients never create an account or a password. The link in each project email opens their
          project in your branded portal, already signed in, where they approve, pay, download and comment on videos.
          Payment links work without a login too.
        </p>
      ),
    },
  ],
  related: [
    "local-seo-for-real-estate-photographers",
    "best-website-builder-for-real-estate-photographers",
    "how-to-sell-property-websites-to-agents",
  ],
  cta: {
    title: "Get found, get booked, and keep every agent you win",
    body: "A website with Book a Shoot and instant estimates, a page for every town you serve, delivery and payment without client accounts, and property websites that credit your work.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

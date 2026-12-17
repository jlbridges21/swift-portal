import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const VIRTUANCE = "https://support.virtuance.com/support/solutions/articles/26000050784-new-client-tips-and-orientation";
const BOXBROWNIE = "https://www.boxbrownie.com/image-enhancement";
const PHOTOUP = "https://www.photoup.net/pricing/";
const CRMLS_FAQ = "https://kb.crmls.org/wp-content/uploads/2019/04/2026_Photographs_and_Media_FAQs.pdf";
const ARMLS_MEDIA = "https://armls.com/media";

export const article: BlogArticle = {
  slug: "real-estate-photography-turnaround-time",
  title: "Real estate photography turnaround time: how fast agents expect photos",
  seoTitle: "Real estate photography turnaround time: what agents expect",
  description:
    "Next-day is the norm: Virtuance delivers by 5 p.m. the day after the shoot. See turnaround targets by deliverable, MLS photo deadlines and where the hours go.",
  excerpt:
    "The standard turnaround for real estate photos is the next day. Here is what agents expect for photos, drone, video and twilight, the MLS deadlines that make speed matter, where a delivery day actually goes, and how to cut the handoffs without editing any faster.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-23",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography turnaround time",
  secondaryKeywords: [
    "real estate photo turnaround time",
    "how fast should real estate photos be delivered",
    "next day real estate photos",
    "same day real estate photography",
    "real estate photography delivery time",
    "rush fee real estate photography",
    "real estate video turnaround time",
  ],
  readingMinutes: 6,
  cover: {
    variant: "delivery",
    tint: "emerald",
    label: "Guide",
    alt: "Illustration of a media delivery package on an emerald background",
  },
  quickAnswer: {
    heading: "How fast do agents expect real estate photos?",
    points: [
      <>
        <strong>Next day is the norm</strong> for edited listing photos; same-day is a premium you can charge for.
      </>,
      <>
        <strong>National providers and editing services set the bar:</strong> next-day delivery and 24-hour editing are
        sold as standard.
      </>,
      <>
        <strong>MLS deadlines make it urgent:</strong> some MLSs require a photo within 2 to 4 days of entry or going
        Active.
      </>,
      <>
        <strong>Most lost time is handoffs,</strong> not editing: uploading, notifying, invoicing and waiting on payment.
      </>,
      <>
        <strong>Publish your turnaround</strong> on your price list, with weekend and rush rules.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The standard <strong>real estate photography turnaround time</strong> is next-day delivery: edited photos in the
        agent&apos;s hands within about 24 hours of the shoot. National providers set that expectation, and Virtuance,
        for example, promises delivery <Ext href={VIRTUANCE}>the day after your photoshoot by 5pm</Ext>.
      </p>
      <p>
        Same-day is a premium. Two or three days is acceptable only for video, floor plans or heavy retouching, and only
        if you said so up front. Below are turnaround targets by deliverable, the MLS rules that make speed matter, where
        a delivery day actually goes, and how to shorten it without editing any faster.
      </p>
    </>
  ),
  sections: [
    {
      id: "expectations",
      title: "What turnaround do agents expect for each deliverable?",
      tocLabel: "Targets by deliverable",
      body: () => (
        <>
          <p>
            There is no official standard, so look at what agents can buy elsewhere. Virtuance delivers the next day by 5
            p.m., or by noon with a paid rush upgrade, and shoots on a Saturday arrive Monday. Editing services compete
            on the same clock: BoxBrownie says it will{" "}
            <Ext href={BOXBROWNIE}>complete image enhancement projects within 24 hours</Ext>, and PhotoUp lists{" "}
            <Ext href={PHOTOUP}>24-hour standard delivery</Ext>. If an outsourced editor can hit 24 hours, agents assume
            you can too.
          </p>
          <ComparisonTable
            caption="Suggested turnaround targets to publish on your price list"
            columns={["Deliverable", "Standard target", "Rush option"]}
            rows={[
              ["Edited listing photos", "Next day", "Same day or next morning, for a fee"],
              ["Drone photos", "Next day, with the photos", "Same as photos"],
              ["Twilight photos", "Next day", "Rarely needed: the listing photos usually go first"],
              ["Listing video", "2 to 3 business days", "Next business day, for a fee"],
              ["Floor plans and 3D tours", "Depends on your vendor's processing time", "Ask your vendor"],
              ["Revisions", "Same or next business day", "Included or priced in your policy"],
            ]}
            note="These are planning targets, not an industry rule. Set your own and put them in writing."
          />
          <p>
            Whatever you choose, write it down. A turnaround that appears on your price list and order confirmation sets
            the expectation before the agent can assume one. The <SiteLink href="/glossary#turnaround-time">turnaround
            time</SiteLink> entry in our glossary has a short definition you can adapt.
          </p>
        </>
      ),
    },
    {
      id: "mls",
      title: "Why does turnaround time matter so much to agents?",
      tocLabel: "MLS deadlines",
      body: () => (
        <>
          <p>
            Agents often schedule photos right before a listing goes live, and many MLSs require a photo soon after a
            listing is entered. Two examples from MLS rulebooks:
          </p>
          <ul>
            <li>
              California&apos;s CRMLS requires at least one photo showing a substantial portion of the exterior{" "}
              <Ext href={CRMLS_FAQ}>within two (2) calendar days from entry</Ext>, including Coming Soon listings.
            </li>
            <li>
              Arizona&apos;s ARMLS says agents{" "}
              <Ext href={ARMLS_MEDIA}>must add at least one front exterior photo within four days</Ext> of a
              residential listing going Active.
            </li>
          </ul>
          <p>
            Rules differ by MLS and change, so treat these as examples and check your local rulebook. The point holds
            everywhere: a late gallery can put your client out of compliance or delay the listing, and the agent
            remembers that. Our guide to <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> covers the other
            rules that affect delivery, such as branding and digital alterations.
          </p>
        </>
      ),
    },
    {
      id: "where-time-goes",
      title: "Where does the time between shoot and delivery actually go?",
      tocLabel: "Where the hours go",
      body: () => (
        <>
          <p>
            Editing is rarely the whole delay. A typical next-day delivery has seven steps, and every handoff between
            them is where a day slips:
          </p>
          <Steps
            items={[
              { title: "Import and back up", body: <p>Copy cards to two places before you leave the last shoot of the day.</p> },
              { title: "Cull and merge", body: <p>Pick the frames and merge brackets. This is mechanical and easy to batch.</p> },
              {
                title: "Edit",
                body: (
                  <p>
                    In-house or outsourced. If you outsource, the vendor&apos;s 24 hours starts when you upload, not when
                    you shoot. See{" "}
                    <BlogLink slug="outsourcing-real-estate-photo-editing">outsourcing real estate photo editing</BlogLink>.
                  </p>
                ),
              },
              { title: "Export MLS and full-size files", body: <p>Two sizes, named so the agent knows which to upload.</p> },
              { title: "Upload and notify", body: <p>Upload the gallery and tell the agent it is ready, with one link.</p> },
              { title: "Invoice", body: <p>Send the balance, ideally in the same message as the gallery.</p> },
              { title: "Payment and download", body: <p>The agent pays and downloads. If these are separate tools, this step stalls.</p> },
            ]}
          />
          <p>
            Steps 5 to 7 are pure admin, and they are the ones that turn &quot;edited by 10 a.m.&quot; into &quot;the
            agent downloaded at 4 p.m.&quot; The <SiteLink href="/resources/photography-workflow-checklist">photography
            workflow checklist</SiteLink> lists every step so nothing waits on memory.
          </p>
        </>
      ),
    },
    {
      id: "policy",
      title: "What should a turnaround policy say?",
      tocLabel: "Policy wording",
      body: () => (
        <>
          <p>
            A turnaround policy answers four questions before the agent asks them: when the clock starts, what
            &quot;delivered&quot; means, what happens on weekends, and what speed costs. Copy this and change the numbers
            to yours:
          </p>
          <blockquote>
            <p>
              <strong>Delivery times.</strong> Edited photos and drone photos are delivered by 5 p.m. the next business
              day after your shoot. Listing videos are delivered within 3 business days. Saturday shoots are delivered
              Monday.
            </p>
            <p>
              <strong>Rush delivery.</strong> Need photos sooner? Add rush delivery when you book for delivery by 9 a.m.
              the next morning, or same-day for shoots finished before noon, subject to availability.
            </p>
            <p>
              <strong>How you receive them.</strong> You get one link to preview your photos, request changes, pay the
              balance and download MLS-size and full-size files.
            </p>
            <p>
              <strong>Revisions.</strong> Requests sent within 7 days are completed within 1 business day.
            </p>
          </blockquote>
          <p>
            Put the same wording on your booking page and in your order confirmation email, so the promise is in
            writing before the shoot. Our <SiteLink href="/resources/photography-email-templates">photography email
            templates</SiteLink> include a confirmation you can paste it into.
          </p>
        </>
      ),
    },
    {
      id: "faster",
      title: "How can I deliver faster without editing faster?",
      tocLabel: "Speed it up",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Cap the day.</strong> Book only as many shoots as you can edit by your deadline; see{" "}
              <BlogLink slug="how-many-shoots-per-day-real-estate-photographer">how many shoots per day you can
              handle</BlogLink>.
            </li>
            <li>
              <strong>Upload the night of the shoot.</strong> Even unedited, the files are off your cards and ready for an
              editor first thing.
            </li>
            <li>
              <strong>Deliver MLS-ready sizes.</strong> Agents should never resize. If you need to, the free{" "}
              <SiteLink href="/tools/mls-photo-resizer">MLS photo resizer</SiteLink> does it in the browser.
            </li>
            <li>
              <strong>Send one link that does everything:</strong> preview, pay and download. Our step-by-step on the{" "}
              <BlogLink slug="fastest-way-to-deliver-real-estate-photos">fastest way to deliver real estate
              photos</BlogLink> shows the options.
            </li>
            <li>
              <strong>Agree on revisions in advance</strong> so one fix doesn&apos;t reopen the whole gallery; see{" "}
              <BlogLink slug="real-estate-photo-revision-requests">handling photo revision requests</BlogLink>.
            </li>
          </ul>
          <Callout tone="tip" title="Price speed, don't give it away">
            <p>
              If you offer same-day delivery, charge for it. Virtuance sells a noon next-day upgrade for $25, a useful
              reference point for what agents already pay for speed. Weekend shoots need a rule too: say whether Saturday
              work arrives Sunday or Monday.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal shorten the delivery handoff?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            I started ShootPortal partly because delivering listing photos from Google Drive looked unprofessional next to
            the work itself. In ShootPortal, delivery, review and payment happen on the same project page your client
            already uses:
          </p>
          <ul>
            <li>
              Upload photos (and videos up to 5 GB per file) to the project. When it moves to Review, the client gets the
              &quot;deliverables ready&quot; email with a one-click link that opens their project, no password needed.
            </li>
            <li>Previews are visible right away. The client can comment on a photo, approve it or ask for changes.</li>
            <li>
              With &quot;Unlock downloads after delivery&quot; on, full-resolution downloads open when the project
              reaches Delivered, which happens automatically when an online payment clears the balance.
            </li>
            <li>
              The agent downloads MLS size (fit in 2048 px) or print size, one photo at a time or as a ZIP, and gets a
              receipt automatically.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the client portal with media ready, deliverables to approve and a Pay Now button.">
            <AppScreen view="portal-pay" />
          </Figure>
          <p>
            That removes steps 5 to 7 above as separate jobs. The full method is in{" "}
            <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before you deliver</BlogLink>, and
            the glossary explains <SiteLink href="/glossary#pay-to-download">pay-to-download</SiteLink> delivery.
          </p>
          <ProductCallout
            title="Send a gallery that unlocks the moment the agent pays"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Upload once, and the client previews, approves, pays and downloads MLS-ready files from one link. See the{" "}
              <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> page.
            </p>
          </ProductCallout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is 24-hour turnaround realistic for a solo photographer?",
      answerText:
        "Yes, if you cap the number of shoots per day to what you can edit overnight, or outsource editing to a service with 24-hour delivery. It breaks when you book a full day and edit everything yourself the same night.",
      answer: (
        <p>
          Yes, if you cap the number of shoots per day to what you can edit overnight, or outsource editing to a service
          with 24-hour delivery. It breaks when you book a full day and edit everything yourself the same night.
        </p>
      ),
    },
    {
      question: "Should I charge a rush fee for same-day photos?",
      answerText:
        "Yes. Same-day delivery pushes other work back, so price it. Virtuance, for example, charges $25 to move next-day delivery to noon. Put your rush fee on your price list so agents can choose it.",
      answer: (
        <p>
          Yes. Same-day delivery pushes other work back, so price it. Virtuance, for example, charges $25 to move
          next-day delivery to noon. Put your rush fee on your price list so agents can choose it.
        </p>
      ),
    },
    {
      question: "How long should real estate video take to deliver?",
      answerText:
        "A 2 to 3 business day target is a sensible starting point, because editing, music and revisions take longer than photos. Deliver the photos first so the listing isn't waiting on the video.",
      answer: (
        <p>
          A 2 to 3 business day target is a sensible starting point, because editing, music and revisions take longer
          than photos. Deliver the photos first so the listing isn&apos;t waiting on the video.
        </p>
      ),
    },
    {
      question: "When does the turnaround clock start?",
      answerText:
        "Say it in your policy. The clearest version is from the end of the shoot, counting business days, with Saturday shoots delivered on the next business day.",
      answer: (
        <p>
          Say it in your policy. The clearest version is from the end of the shoot, counting business days, with Saturday
          shoots delivered on the next business day.
        </p>
      ),
    },
    {
      question: "Can clients download photos before they pay in ShootPortal?",
      answerText:
        "Only if you allow it. With Unlock downloads after delivery turned on, clients see previews right away but full-resolution downloads open when the project reaches Delivered. You can also allow or restrict downloads per project.",
      answer: (
        <p>
          Only if you allow it. With Unlock downloads after delivery turned on, clients see previews right away but
          full-resolution downloads open when the project reaches Delivered. You can also allow or restrict downloads per
          project.
        </p>
      ),
    },
  ],
  related: [
    "fastest-way-to-deliver-real-estate-photos",
    "get-paid-before-delivering-real-estate-photos",
    "how-to-deliver-real-estate-photos",
  ],
  cta: {
    title: "Deliver next day without the admin",
    body: "One link where agents preview, approve, pay and download MLS-ready photos, with downloads that unlock when the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

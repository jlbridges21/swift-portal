import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const NAR_CODE = "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";
const PHOTOUP = "https://www.photoup.net/pricing/";

export const article: BlogArticle = {
  slug: "real-estate-photo-revision-requests",
  title: "Real estate photo revision requests: how to handle them without losing a day",
  seoTitle: "Real estate photo revision requests: handle them fast",
  description:
    "Some MLSs, like CRMLS, ban removing real parts of a property, so not every agent edit is allowed. Get a revision policy to copy and a same-day fix workflow.",
  excerpt:
    "Most revision requests from agents are small: a color shift, a crop, a reflection someone spotted. The day gets lost in collecting them from texts and emails, and in the requests you shouldn't do at all. Here is a request-by-request table, a revision policy you can copy, the edits MLS rules forbid, and a workflow that turns fixes around the same day.",
  category: "client-management",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-28",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photo revision requests",
  secondaryKeywords: [
    "real estate photography revision policy",
    "photo revision request from agent",
    "how many revisions real estate photos",
    "real estate photo edit requests",
    "photography revision policy template",
    "agent asked to edit listing photos",
    "real estate photo corrections",
  ],
  readingMinutes: 6,
  cover: {
    variant: "review",
    tint: "rose",
    label: "How-to",
    alt: "Illustration of review comments on a photo, on a rose background",
  },
  quickAnswer: {
    heading: "How do I handle revision requests from agents?",
    points: [
      <>
        <strong>Publish a revision policy:</strong> a request window, what is included, and what is billed as a new
        edit.
      </>,
      <>
        <strong>Collect feedback in one place,</strong> per photo, not across texts, emails and calls.
      </>,
      <>
        <strong>Batch fixes</strong> at a set time each day and reply once when they are done.
      </>,
      <>
        <strong>Refuse edits that misrepresent the property.</strong> Many MLS rules ban removing permanent features.
      </>,
      <>
        <strong>Prevent the rest</strong> with a prep checklist and an agreed shot list before the shoot.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Handle <strong>real estate photo revision requests</strong> with three things: a written revision policy, one
        place where the agent leaves feedback on each photo, and a set time each day when you make the fixes. Most
        requests take minutes to fix; what loses the day is collecting them and going back and forth.
      </p>
      <p>
        A few requests you should turn down, because they would make the listing misleading or break MLS rules. Below is
        a table of common requests and how to answer each, a policy you can copy, the edits to refuse, and a workflow
        that clears revisions the same day.
      </p>
    </>
  ),
  sections: [
    {
      id: "types",
      title: "What kinds of revision requests do agents send?",
      tocLabel: "Common requests",
      body: () => (
        <>
          <p>Sort every request into one of three buckets: a fix you owe, an extra you can sell, or an edit you decline.</p>
          <ComparisonTable
            caption="Common real estate photo revision requests and how to answer them"
            columns={["Request", "Example", "How to answer"]}
            rows={[
              ["Color or exposure", "\"The kitchen looks yellow\"", "Included: fix it"],
              ["Missed cleanup", "Reflection in a mirror, a stray cord, a lens flare", "Included: fix it"],
              ["Crop or straighten", "\"Can the living room be wider?\"", "Included if the frame allows it"],
              ["Photo selection", "Swap a bathroom angle for another frame", "Included within your delivered set"],
              ["Remove temporary items", "Cars in the driveway, trash cans, a hose", "Often a paid edit; disclose if your MLS requires it"],
              ["Virtual staging or twilight", "Add furniture to an empty room", "Paid add-on, labeled as virtually staged"],
              ["Remove permanent features", "Power lines, a neighbor's house, a cracked driveway", "Decline: misrepresents the property"],
              ["Reshoot", "The home wasn't ready, or the agent wants different rooms", "Billed as a new visit unless it was your error"],
            ]}
          />
          <p>
            For how to handle the paid cleanup edits, see{" "}
            <BlogLink slug="remove-clutter-real-estate-photos">removing clutter from real estate photos</BlogLink> and{" "}
            <BlogLink slug="sky-replacement-real-estate">sky replacement for real estate</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "refuse",
      title: "Which revision requests should I refuse?",
      tocLabel: "Edits to refuse",
      body: () => (
        <>
          <p>
            Agents are bound by rules on honest advertising, and your photos are their advertising. The National
            Association of REALTORS® Code of Ethics says members{" "}
            <Ext href={NAR_CODE}>shall present a true picture</Ext> in their advertising, and its Standard of Practice
            12-10 extends that to images, including &quot;use of misleading images.&quot;
          </p>
          <p>
            MLS rules can be more specific. California&apos;s CRMLS, for example, says subscribers{" "}
            <Ext href={CRMLS_ALTERED}>may not alter images or photos to change or remove elements from the property</Ext>,
            allows routine edits such as color correction and straightening, and requires altered images such as virtual
            staging to be labeled and shown next to the original. Its first violation brings a warning and then a fine.
          </p>
          <p>
            Rules differ by MLS and change, so check the agent&apos;s MLS rulebook (our{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> guide is a start). This is general information,
            not legal advice. When in doubt, decline politely and explain that the edit would put the listing at risk,
            not that you don&apos;t want to do it:
          </p>
          <blockquote>
            <p>
              &quot;I can&apos;t remove the power lines: they are part of what a buyer will see, and the MLS treats
              removing them as a misleading alteration. I can shoot that angle from lower next time so they&apos;re less
              prominent.&quot;
            </p>
          </blockquote>
        </>
      ),
    },
    {
      id: "policy",
      title: "What should a revision policy for real estate photos say?",
      tocLabel: "Revision policy",
      body: () => (
        <>
          <p>
            A policy turns every request into a yes, a price or a polite no, without a debate. Put it on your price list
            and in your booking confirmation. Copy this and adjust it:
          </p>
          <blockquote>
            <p>
              <strong>Revisions.</strong> Corrections to color, exposure, cropping and missed cleanup are free when
              requested within 7 days of delivery, and are completed within 1 business day.
            </p>
            <p>
              <strong>Edits beyond the original order</strong>, such as removing cars or bins, virtual staging or
              twilight conversions, are billed at our add-on prices.
            </p>
            <p>
              <strong>We don&apos;t remove or change permanent features</strong> of the property, in line with MLS
              rules on altered images.
            </p>
            <p>
              <strong>Reshoots</strong> are free if the issue was our error, and billed as a new visit if the home
              wasn&apos;t ready or the order changed.
            </p>
            <p>
              <strong>How to request.</strong> Leave a comment on each photo in your gallery, so nothing gets lost.
            </p>
          </blockquote>
          <p>
            Our <BlogLink slug="photography-contract-template">photography contract template</BlogLink> has a matching
            clause if you want the policy signed before the shoot.
          </p>
        </>
      ),
    },
    {
      id: "workflow",
      title: "How do I turn revisions around without losing a day?",
      tocLabel: "Same-day workflow",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Ask for all feedback at once",
                body: <p>Tell agents to review the whole gallery and send everything in one pass, on the photos themselves.</p>,
              },
              {
                title: "Triage against the policy",
                body: <p>Mark each request as a fix, a paid extra or a decline, and answer the extras and declines first.</p>,
              },
              {
                title: "Batch fixes at a set time",
                body: <p>For example, every day at 4 p.m. Context switching between shoots and one-off edits is the real time cost.</p>,
              },
              {
                title: "Replace the file in place",
                body: <p>Swap the corrected photo into the same gallery, so the agent doesn&apos;t juggle two links.</p>,
              },
              {
                title: "Reply once",
                body: <p>One message: what you fixed, what is billed, what you declined and why.</p>,
              },
            ]}
          />
          <p>
            If you outsource editing, read your editor&apos;s revision terms before you promise anything. PhotoUp, for
            example, lists <Ext href={PHOTOUP}>unlimited revisions</Ext> on its pricing page; others charge. Plan your own
            policy around theirs, and see{" "}
            <BlogLink slug="outsourcing-real-estate-photo-editing">outsourcing real estate photo editing</BlogLink> for
            how to brief them.
          </p>
          <p>
            Fewer revisions start before the shoot. Send the seller a{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">home prep checklist</BlogLink>, and agree on the
            rooms and add-ons with an{" "}
            <SiteLink href="/resources/real-estate-photography-order-form">order form</SiteLink>. Every request you
            prevent is one you never have to fix, and fast fixes protect your{" "}
            <BlogLink slug="real-estate-photography-turnaround-time">real estate photography turnaround time</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal handle revision requests?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>ShootPortal keeps feedback on the work itself, in the client&apos;s project:</p>
          <ul>
            <li>
              <strong>Comments on each photo.</strong> When a project is in Review, the agent opens each photo full
              screen, leaves comments, and approves it or asks for changes. When they finish, &quot;Done with
              feedback&quot; flags the photo as needing changes and notifies you.
            </li>
            <li>
              <strong>Timestamped video comments</strong> on each version of a video, with replies, so &quot;at 0:42 the
              music is too loud&quot; lands on the right frame. See{" "}
              <BlogLink slug="how-to-get-client-feedback-on-video">getting client feedback on video</BlogLink>.
            </li>
            <li>
              <strong>Revision requests after delivery.</strong> At other stages, the client sends a written request from
              the &quot;Request a Revision&quot; card. You mark it pending, in progress or completed with a note, and
              the client is notified.
            </li>
            <li>
              <strong>Fix in place.</strong> Edit in the built-in photo editor and use Save to Project, and the corrected
              version becomes the delivered file everywhere, with earlier versions kept.
            </li>
            <li>
              <strong>One message thread per client</strong> for anything else. Messages are text only, so photo
              feedback stays on the photos.
            </li>
          </ul>
          <p>
            Approvals lock once the project is delivered or paid after approval, so a request after that comes through
            the revision card instead of reopening the whole gallery.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: version 2 of a listing film with timestamped client comments, replies and Resolve buttons.">
            <AppScreen view="video-review" />
          </Figure>
          <ProductCallout
            title="Collect every revision on the photo it belongs to"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Agents comment, approve or ask for changes on each photo and video in your branded portal, and you fix and
              replace the file in the same project. See the{" "}
              <SiteLink href="/video-review-approval-software">review and approval software</SiteLink> page.
            </p>
          </ProductCallout>
          <Callout tone="note" title="What it doesn't do">
            <p>
              ShootPortal doesn&apos;t draw markup on photos or video frames (a comment can pin one point on a video
              frame), and it doesn&apos;t bill revision fees automatically: add a paid edit to the invoice yourself.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many revisions should I include with real estate photos?",
      answerText:
        "Instead of counting rounds, include corrections to color, exposure, cropping and missed cleanup within a set window, such as 7 days, and bill anything beyond the original order. Rounds invite agents to save requests; a window keeps them prompt.",
      answer: (
        <p>
          Instead of counting rounds, include corrections to color, exposure, cropping and missed cleanup within a set
          window, such as 7 days, and bill anything beyond the original order. Rounds invite agents to save requests; a
          window keeps them prompt.
        </p>
      ),
    },
    {
      question: "Can I charge for revision requests?",
      answerText:
        "Yes, for anything beyond fixing your own work: object removal, virtual staging, twilight conversions and reshoots caused by an unready home. Put the prices on your price list so the charge is never a surprise.",
      answer: (
        <p>
          Yes, for anything beyond fixing your own work: object removal, virtual staging, twilight conversions and
          reshoots caused by an unready home. Put the prices on your price list so the charge is never a surprise.
        </p>
      ),
    },
    {
      question: "An agent wants power lines removed. What do I say?",
      answerText:
        "Explain that power lines are part of the property's surroundings and removing them can count as a misleading alteration under MLS rules, which puts the agent's listing at risk. Offer a different angle on a future shoot instead.",
      answer: (
        <p>
          Explain that power lines are part of the property&apos;s surroundings and removing them can count as a
          misleading alteration under MLS rules, which puts the agent&apos;s listing at risk. Offer a different angle on
          a future shoot instead.
        </p>
      ),
    },
    {
      question: "How fast should I turn around a revision?",
      answerText:
        "Within one business day for simple corrections. Agents usually need the fix before the listing goes live, so a revision that takes longer than the original edit undoes the value of fast delivery.",
      answer: (
        <p>
          Within one business day for simple corrections. Agents usually need the fix before the listing goes live, so a
          revision that takes longer than the original edit undoes the value of fast delivery.
        </p>
      ),
    },
    {
      question: "Can agents request revisions after they have downloaded the photos?",
      answerText:
        "In ShootPortal, yes. Once a project is delivered, the client can send a written request from the Request a Revision card in their project, and you update its status and notify them when it's done.",
      answer: (
        <p>
          In ShootPortal, yes. Once a project is delivered, the client can send a written request from the Request a
          Revision card in their project, and you update its status and notify them when it&apos;s done.
        </p>
      ),
    },
  ],
  related: ["mls-photo-rules", "how-to-get-client-feedback-on-video", "real-estate-photography-turnaround-time"],
  cta: {
    title: "Get revisions on the photo, not in your texts",
    body: "Per-photo comments and approvals, timestamped video feedback, and revision requests with status updates, all inside the client's project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

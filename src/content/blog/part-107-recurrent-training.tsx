import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";

const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_UAS_FAQ = "https://www.faa.gov/faq?combine=&field_faq_category_target_id=1491";
const ALC_677 = "https://www.faasafety.gov/gslac/ALC/CourseLanding.aspx?cID=677";
const ALC_515 = "https://www.faasafety.gov/gslac/ALC/CourseLanding.aspx?cID=515";
const FAASAFETY = "https://www.faasafety.gov/";
const FAASAFETY_FAQ = "https://www.faasafety.gov/OnlineHelp/faq.aspx";
const AC_107_2A = "https://www.faa.gov/documentlibrary/media/advisory_circular/ac_107-2a.pdf";
const ECFR_107_7 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-A/section-107.7";
const ECFR_107_12 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.12";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";
const ECFR_107_65 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.65";
const ECFR_107_73 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.73";
const ECFR_107_74 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.74";
const ECFR_61_56 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61/subpart-A/section-61.56";

export const article: BlogArticle = {
  slug: "part-107-recurrent-training",
  title: "Part 107 Recurrent Training: How to Stay Current With the Free FAA Course",
  seoTitle: "Part 107 Recurrent Training: Free FAA Course, Step by Step",
  description:
    "Part 107 recurrent training is the free FAA online course (ALC-677) you must complete every 24 calendar months. See each step, the deadline math and proof.",
  excerpt:
    "Your Remote Pilot Certificate never expires, but your right to use it does. This guide covers the 24-calendar-month rule in 14 CFR 107.65, how to complete the free ALC-677 course on FAASafety.gov step by step, what it covers, how to prove you're current, what happens if you lapse, and the ALC-515 option for Part 61 pilots.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "part 107 recurrent training",
  secondaryKeywords: [
    "part 107 recurrent",
    "part 107 renewal",
    "how to renew part 107",
    "alc-677",
    "faa recurrent training drone",
    "part 107 recurrent training certificate",
    "part 107 currency",
    "alc-515 part 61",
  ],
  readingMinutes: 7,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Drone Pilot Guide",
    alt: "Illustration of a checklist with ticked items on a teal background",
  },
  quickAnswer: {
    heading: "What is Part 107 recurrent training?",
    points: [
      <>
        <strong>A free FAA online course</strong>, Part 107 Small UAS Recurrent (ALC-677), taken on FAASafety.gov.
      </>,
      <>
        <strong>Due within every 24 calendar months</strong> of your last initial test or recurrent training (14 CFR
        107.65). Calendar months means you have until the last day of the 24th month.
      </>,
      <>
        <strong>Your certificate doesn&apos;t expire.</strong> The FAA doesn&apos;t issue a new card; you keep the
        course&apos;s certificate of completion as proof of currency.
      </>,
      <>
        <strong>If you lapse, you can&apos;t fly under Part 107</strong> until you complete the course. You don&apos;t
        retake the knowledge test.
      </>,
      <>
        <strong>Part 61 pilots with a current flight review</strong> can take ALC-515 instead.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Part 107 recurrent training is the FAA&apos;s free online course, Part 107 Small UAS Recurrent (ALC-677) on
        FAASafety.gov, that every remote pilot must complete within each 24 calendar months to keep flying under Part
        107. Your Remote Pilot Certificate itself never expires, but under{" "}
        <Ext href={ECFR_107_65}>14 CFR 107.65</Ext> you can&apos;t use it unless you passed the initial test or finished
        recurrent training within the previous 24 calendar months.
      </p>
      <p>
        The course is free and runs in a browser. Below: how the deadline is calculated, how to complete ALC-677 step
        by step, what it covers, how to prove you&apos;re current, and what to do if you&apos;ve lapsed. For a pilot
        <BlogLink slug="how-to-start-drone-photography-business">running a drone business</BlogLink>, a lapse means you can&apos;t legally fly the jobs already on the calendar.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Every requirement here is cited to the eCFR, FAA.gov or FAASafety.gov as checked on December 16, 2026. Course
          numbers, website steps and rules can change, so confirm on the FAA&apos;s current pages before you rely on
          them. This is a guide, not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-it-is",
      title: "What is Part 107 recurrent training, and who needs it?",
      tocLabel: "What it is",
      body: () => (
        <>
          <p>
            Anyone who acts as remote pilot in command under Part 107 needs a Remote Pilot Certificate and must be
            current (<Ext href={ECFR_107_12}>14 CFR 107.12</Ext>). Section 107.65 gives three ways to be current: within
            the previous 24 calendar months you passed the initial knowledge test, completed recurrent training, or, if
            you hold a Part 61 pilot certificate with a current flight review, completed the Part 61 training.
          </p>
          <p>
            Before April 6, 2021, staying current meant passing a recurrent knowledge test (section 107.65(d) still
            refers to it). Today the FAA&apos;s <Ext href={FAA_BECOME_PILOT}>Become a Drone Pilot</Ext> page lists
            ALC-677 for &quot;anyone who holds a part 107 remote pilot certificate (regardless of aeronautical knowledge
            recency)&quot;. See also the glossary entry on{" "}
            <SiteLink href="/glossary#recurrent-training">recurrent training</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "deadline",
      title: "How often is Part 107 recurrent training due?",
      tocLabel: "When it's due",
      body: () => (
        <>
          <p>
            Within every 24 calendar months. &quot;Calendar months&quot; matters: the clock runs to the end of the
            month, not to the exact date. The FAA&apos;s Advisory Circular{" "}
            <Ext href={AC_107_2A}>AC 107-2A</Ext> (Figure 6-1) gives worked examples, summarized here.
          </p>
          <ComparisonTable
            caption="How the 24-calendar-month deadline works (examples from FAA AC 107-2A, Figure 6-1)"
            columns={["What happened", "Next training due by", "Why"]}
            rows={[
              [
                "Passed the initial test on September 13, 2020",
                "September 30, 2022",
                "24 calendar months run to the last day of the month",
              ],
              [
                "Took recurrent training early, on July 15, 2020",
                "July 31, 2022",
                "The new 24 months start from the training date, so early completion moves your deadline earlier",
              ],
              [
                "Missed September 30, 2020 and completed training on October 5, 2020",
                "October 31, 2022",
                "No Part 107 flying from October 1 to October 5, 2020",
              ],
            ]}
            note="Dates are the FAA's own examples. Your deadline counts from your most recent initial test or recurrent training."
          />
          <p>
            In practice: take the date on your last test report or course certificate, count forward 24 months, and
            your deadline is the last day of that month. Finishing early is allowed, but the next deadline counts from
            the new date, so a reminder two months out is enough.
          </p>
        </>
      ),
    },
    {
      id: "how-to-complete",
      title: "How do you complete the FAA recurrent course, step by step?",
      tocLabel: "Step by step",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Sign in to FAASafety.gov, or create an account",
                body: (
                  <>
                    Go to <Ext href={FAASAFETY}>FAASafety.gov</Ext>, the FAA Safety Team site. Creating an account is
                    free. Use an email address you&apos;ll still have in two years, because your certificate of
                    completion lives in this account.
                  </>
                ),
              },
              {
                title: "Open ALC-677 and enroll",
                body: (
                  <>
                    Find <Ext href={ALC_677}>Part 107 Small UAS Recurrent (ALC-677)</Ext> in the course catalog. The
                    course page states the cost as &quot;No&quot; and says completing it satisfies the 24-month recency
                    requirement. According to the <Ext href={FAASAFETY_FAQ}>FAASafety.gov help FAQ</Ext>, you have to
                    enroll, not preview, to see the exam.
                  </>
                ),
              },
              {
                title: "Work through the modules",
                body: (
                  <>
                    The course page lists an introduction, the main &quot;Part 107 sUAS Recurrent, Non-61 Pilots&quot;
                    module, resources, a glossary and a review. The help FAQ says most FAASafety.gov courses can be
                    completed over several sessions; if a course must be done in one sitting, it tells you before you
                    start.
                  </>
                ),
              },
              {
                title: "Pass the end-of-course exam",
                body: (
                  <>
                    Online courses are credited once you complete the course and score 100% on the exam, per the{" "}
                    <Ext href={FAASAFETY_FAQ}>FAASafety.gov FAQ</Ext>. Treat the modules as study material, not a
                    formality.
                  </>
                ),
              },
              {
                title: "Save your certificate of completion",
                body: (
                  <>
                    In your account, open Courses &amp; Events, then My Courses, and click View Certificate. Save the PDF
                    and print a copy. You can re-print it from the same place later.
                  </>
                ),
              },
              {
                title: "Set your next deadline",
                body: (
                  <>
                    Count 24 calendar months from the completion date and put a reminder two months before the end of
                    that month.
                  </>
                ),
              },
            ]}
          />
          <p>
            The FAA doesn&apos;t publish how long ALC-677 takes. If the material feels rusty, the{" "}
            <BlogLink slug="part-107-study-guide">Part 107 study guide</BlogLink> covers the same topics with practice
            questions.
          </p>
        </>
      ),
    },
    {
      id: "what-it-covers",
      title: "What does Part 107 recurrent training cover?",
      tocLabel: "What it covers",
      body: () => (
        <>
          <p>
            Recurrent training covers the same knowledge areas as the initial test. Under{" "}
            <Ext href={ECFR_107_73}>14 CFR 107.73</Ext> they are:
          </p>
          <ul>
            <li>Regulations on small UAS rating privileges, limitations and flight operation</li>
            <li>Airspace classification, operating requirements and flight restrictions</li>
            <li>Aviation weather sources and the effects of weather on performance</li>
            <li>Small unmanned aircraft loading, and determining its performance</li>
            <li>Emergency procedures and crew resource management</li>
            <li>Radio communication procedures and airport operations</li>
            <li>Physiological effects of drugs and alcohol</li>
            <li>Aeronautical decision-making and judgment</li>
            <li>Maintenance and preflight inspection procedures</li>
            <li>Operation at night</li>
          </ul>
          <p>
            The night topic has a practical payoff. Under <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>, <BlogLink slug="part-107-night-flying-rules">flying at night</BlogLink>
            requires that you completed the initial test or training after April 6, 2021 (and the drone needs
            anti-collision lighting visible for 3 statute miles). Anyone who has finished current recurrent training
            meets the knowledge half of that rule, which matters for twilight real estate aerials that run past civil
            twilight.
          </p>
          <p>
            For an airspace refresher, read{" "}
            <BlogLink slug="drone-airspace-classes">drone airspace classes explained</BlogLink> and{" "}
            <BlogLink slug="laanc-explained">how LAANC authorization works</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "proof",
      title: "How do you prove you're current?",
      tocLabel: "Proving currency",
      body: () => (
        <>
          <p>
            With the certificate of completion. The FAA&apos;s <Ext href={FAA_UAS_FAQ}>drone FAQ</Ext> says the FAA does
            not issue a new remote pilot certificate after recurrent training, because the certificate does not expire,
            and that &quot;You must be able to show a copy of your certificate of completion as proof of currency.&quot;
          </p>
          <p>
            Separately, <Ext href={ECFR_107_7}>14 CFR 107.7</Ext> requires you to have your remote pilot certificate and
            identification on you when flying, and to present them on request to the FAA, the NTSB, the TSA or any
            federal, state or local law enforcement officer. A simple kit covers both:
          </p>
          <ul>
            <li>Your Remote Pilot Certificate (or temporary certificate) and a photo ID</li>
            <li>Your latest certificate of completion or knowledge test report, saved on your phone and printed in the flight bag</li>
            <li>Your drone&apos;s <BlogLink slug="how-to-register-drone-faa">registration certificate</BlogLink>, paper or digital</li>
          </ul>
          <p>
            If a client asks for proof before a job, send the certificate of completion with your Remote Pilot
            Certificate.
          </p>
        </>
      ),
    },
    {
      id: "lapsed",
      title: "What happens if your Part 107 currency lapses?",
      tocLabel: "If you lapse",
      body: (ctx) => (
        <>
          <p>
            You can&apos;t act as remote pilot in command under Part 107 until you complete recurrent training (
            <Ext href={ECFR_107_65}>14 CFR 107.65</Ext>). The certificate isn&apos;t revoked and you don&apos;t retake
            the knowledge test: the FAA lists ALC-677 for any certificate holder &quot;regardless of aeronautical
            knowledge recency&quot;. As the AC 107-2A example shows, the gap is the problem: any day between your
            deadline and your completion date is a day you can&apos;t fly commercially.
          </p>
          <p>
            If you find out late: stop flying Part 107 jobs, complete ALC-677, save the certificate, reschedule any
            shoots in the gap, and put the new deadline in your calendar the same day.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Current and ready to fly paid aerial jobs?"
            body="Give clients an instant drone estimate with travel by driving distance, schedule shoots on a calendar that sends them to Google Calendar or Outlook, and deliver aerials that can unlock when the balance is paid."
          />
          <p>
            ShootPortal doesn&apos;t track your FAA currency for you, so keep that reminder in your own calendar. For the
            rest of the business, from quotes to paid delivery, see the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "part-61",
      title: "Is recurrent training different for Part 61 pilots?",
      tocLabel: "Part 61 pilots",
      body: () => (
        <>
          <p>
            It can be. If you hold a pilot certificate under Part 61 (other than a student pilot certificate) and meet
            the flight review requirements of <Ext href={ECFR_61_56}>14 CFR 61.56</Ext>, section 107.65(c) lets you stay
            current with training that covers the narrower list in <Ext href={ECFR_107_74}>14 CFR 107.74</Ext>. The
            FAA&apos;s <Ext href={FAA_BECOME_PILOT}>Become a Drone Pilot</Ext> page names that course: Part 107 Small UAS
            Recurrent (<Ext href={ALC_515}>ALC-515</Ext>), also free.
          </p>
          <ComparisonTable
            caption="Recurrent training options (FAA.gov and eCFR, checked December 16, 2026)"
            columns={["", "ALC-677", "ALC-515"]}
            rows={[
              ["Who can take it", "Any Part 107 certificate holder", "Part 107 pilots who also hold a Part 61 certificate and a current flight review"],
              ["Topics", "All areas in 14 CFR 107.73, including airspace, radio and airport operations", "The shorter list in 14 CFR 107.74 (regulations, weather effects, loading, emergencies, CRM, performance, maintenance, night)"],
              ["Cost", "Free", "Free"],
              ["Where", "FAASafety.gov", "FAASafety.gov"],
            ]}
          />
          <p>
            A Part 61 pilot whose flight review has lapsed doesn&apos;t qualify for the 107.74 route and can take ALC-677
            like everyone else. If you&apos;re not yet certificated at all, start with{" "}
            <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Part 107 recurrent training free?",
      answerText:
        "Yes. The FAA's Part 107 Small UAS Recurrent course (ALC-677) on FAASafety.gov lists its cost as no, and the FAA's Become a Drone Pilot page describes both ALC-677 and the Part 61 version, ALC-515, as no cost.",
      answer: (
        <p>
          Yes. The <Ext href={ALC_677}>ALC-677 course page</Ext> on FAASafety.gov lists its cost as no, and the FAA&apos;s{" "}
          <Ext href={FAA_BECOME_PILOT}>Become a Drone Pilot</Ext> page describes both ALC-677 and the Part 61 version,
          ALC-515, as no cost.
        </p>
      ),
    },
    {
      question: "Do I get a new Part 107 card after recurrent training?",
      answerText:
        "No. The FAA says the remote pilot certificate does not expire and no new certificate is issued. Completing the course renews your recency for 24 calendar months, and you keep the certificate of completion as proof of currency.",
      answer: (
        <p>
          No. The <Ext href={FAA_UAS_FAQ}>FAA says</Ext> the remote pilot certificate does not expire and no new
          certificate is issued. Completing the course renews your recency for 24 calendar months, and you keep the
          certificate of completion as proof of currency.
        </p>
      ),
    },
    {
      question: "Do I have to retake the Part 107 test if I let my currency lapse?",
      answerText:
        "No. You can't fly under Part 107 while you're not current, but you get current again by completing the online recurrent course. The FAA lists ALC-677 for anyone who holds a Part 107 certificate, regardless of aeronautical knowledge recency.",
      answer: (
        <p>
          No. You can&apos;t fly under Part 107 while you&apos;re not current, but you get current again by completing
          the online recurrent course. The FAA lists ALC-677 for anyone who holds a Part 107 certificate, regardless of
          aeronautical knowledge recency (<Ext href={FAA_BECOME_PILOT}>FAA</Ext>).
        </p>
      ),
    },
    {
      question: "How long does the ALC-677 course take?",
      answerText:
        "The FAA doesn't publish a set time. FAASafety.gov says most of its online courses can be completed over several sessions, and credit is given once you complete the course and score 100% on the exam.",
      answer: (
        <p>
          The FAA doesn&apos;t publish a set time. <Ext href={FAASAFETY_FAQ}>FAASafety.gov</Ext> says most of its online
          courses can be completed over several sessions, and credit is given once you complete the course and score
          100% on the exam.
        </p>
      ),
    },
  ],
  related: ["how-to-get-part-107-license", "part-107-study-guide", "drone-airspace-classes"],
  cta: {
    title: "Current, insured and ready for clients?",
    body: "Quote aerial jobs instantly with travel included, book shoots around real drive time, and deliver in a branded portal that unlocks downloads once the client pays.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};

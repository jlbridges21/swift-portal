import type { Metadata } from "next";
import Link from "next/link";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getArticle } from "@/lib/blog/registry";
import { jsonLdString } from "@/lib/blog/structured-data";
import { faqNode, graph, webAppNode, webPageNode } from "@/lib/marketing-jsonld";
import { getTool } from "@/lib/tools/registry";
import { ACS_URL, ECFR_107_URL, PART_107_QUESTIONS, STUDY_GUIDE_URL } from "@/lib/tools/part-107-questions";
import { AREA_ORDER, AREAS } from "@/lib/tools/part-107-test";
import { Part107Test } from "@/components/tools/part-107-test";
import { Guide, RelatedNext, ToolHero } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("part-107-test");

const ECFR_107_65 = `${ECFR_107_URL}/subpart-C/section-107.65`;
const ECFR_107_71 = `${ECFR_107_URL}/subpart-C/section-107.71`;
const ECFR_107_73 = `${ECFR_107_URL}/subpart-C/section-107.73`;
const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_SAMPLE_TESTS = "https://www.faa.gov/training_testing/testing";
const PHAK = "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak";
/** When the questions and the facts on this page were last checked against the FAA sources. */
const CHECKED = "December 16, 2026";

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const FAQ = [
  {
    q: "How many questions are on the Part 107 test?",
    a: "60 multiple-choice questions. You have up to two hours and need 70% or better to pass, which is at least 42 correct answers, according to the FAA's Remote Pilot Airman Certification Standards (FAA-S-ACS-10B).",
  },
  {
    q: "Are these the real FAA test questions?",
    a: "No. Every question here was written for this tool from the FAA's own sources: 14 CFR Part 107, the Remote Pilot Study Guide, AC 107-2A and the Airman Certification Standards. The FAA does not publish its live test questions. Each answer links to the source so you can check it.",
  },
  {
    q: "Is a passing score on this practice test a guarantee I will pass?",
    a: "No. It is an unofficial study aid. The real test draws from a larger pool and includes chart questions that use the FAA testing supplement. Use your scores to find weak areas, then study those topics in the FAA materials.",
  },
  {
    q: "What happens if I fail the real Part 107 test?",
    a: "You can retake it after 14 calendar days under 14 CFR 107.71. The ACS says no instructor endorsement is needed, but you bring your failed test report to the testing center.",
  },
  {
    q: "Are my scores saved or sent anywhere?",
    a: "Your exam in progress and your score history are saved only in this browser's local storage, so you can close the tab and come back. Nothing is sent to ShootPortal, and the clear history button deletes it.",
  },
];

export default async function Part107PracticeTestPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const articles = TOOL.articles.map((s) => getArticle(s)).filter((a): a is NonNullable<typeof a> => !!a).map((a) => ({ slug: a.slug, title: a.title }));
  const total = PART_107_QUESTIONS.length;

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(TOOL.path, "Part 107 Practice Test", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Part 107 practice test", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Part 107 Practice Test", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Part 107 practice test" }]}
          title="Part 107 practice test"
          intro={
            <p>
              Take a timed 60-question practice exam built like the FAA&apos;s remote pilot knowledge test, or drill one topic at a time. All {total} questions are
              original, and every answer comes with a short explanation and a link to the FAA rule or handbook it is based on.{" "}
              <a href="#about-the-test" className="font-medium text-[#4F46E5] underline underline-offset-2">
                What the real test covers
              </a>
            </p>
          }
        />

        <section id="practice-test" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <Part107Test />
            <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-[#64748B]">
              Unofficial practice tool, not affiliated with the FAA. Questions were checked against FAA sources on {CHECKED}; rules change, so confirm anything you rely
              on in the current <Ext href={ECFR_107_URL}>14 CFR Part 107</Ext>.
            </p>
          </div>
        </section>

        <Guide id="about-the-test" title="What the real Part 107 test is">
          <p>
            To fly a drone for work in the U.S. you need a Remote Pilot Certificate, and first-time pilots get it by passing the FAA&apos;s initial knowledge test, called
            Unmanned Aircraft General, Small (UAG), at an FAA-approved testing center (<Ext href={FAA_BECOME_PILOT}>FAA</Ext>). The FAA&apos;s{" "}
            <Ext href={ACS_URL}>Remote Pilot Airman Certification Standards</Ext> (FAA-S-ACS-10B) describe the format: 60 multiple-choice questions, each with a
            single correct answer, up to two hours to finish, and a score of 70% or better to pass.
          </p>
          <p>The ACS also sets how much of the test each knowledge area makes up. This practice exam draws its 60 questions in proportions inside those ranges:</p>
          <figure className="not-prose my-6 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
            <table className="w-full min-w-[26rem] text-sm">
              <caption className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-left font-medium text-[#0F172A]">Knowledge areas on the Part 107 test</caption>
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="px-5 py-2 font-medium">
                    Area
                  </th>
                  <th scope="col" className="px-5 py-2 text-right font-medium">
                    Share of the FAA test
                  </th>
                  <th scope="col" className="px-5 py-2 text-right font-medium">
                    Questions in this exam
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {AREA_ORDER.map((a) => (
                  <tr key={a}>
                    <th scope="row" className="px-5 py-2.5 text-left font-medium text-[#0F172A]">
                      {AREAS[a].label}
                    </th>
                    <td className="px-5 py-2.5 text-right">{AREAS[a].acsRange}</td>
                    <td className="px-5 py-2.5 text-right">{AREAS[a].examCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption className="border-t border-[#E2E8F0] px-5 py-2.5 text-xs text-[#64748B]">
              Shares from FAA-S-ACS-10B, Appendix 1. The FAA test has 60 questions in total.
            </figcaption>
          </figure>
          <p>
            Operations is the largest area and the broadest: radio procedures, airport operations, emergency procedures, decision-making, physiology and maintenance
            all sit there. The rule that lists the knowledge areas is <Ext href={ECFR_107_73}>14 CFR 107.73</Ext>. If you fail, you can retest after 14 calendar days (
            <Ext href={ECFR_107_71}>14 CFR 107.71</Ext>). Once certified, you keep flying by completing the FAA&apos;s online recurrent training every 24 calendar
            months (<Ext href={ECFR_107_65}>14 CFR 107.65</Ext>).
          </p>
          <p>
            One difference to know about: many real test questions ask you to read a sectional chart or other figure from the FAA&apos;s testing supplement. This
            practice test only includes chart questions where the chart detail is written out in the question, so practice reading the actual supplement too. Our{" "}
            <Link href="/blog/drone-airspace-classes">guide to drone airspace classes</Link> covers the chart symbols.
          </p>
        </Guide>

        <Guide title="How to use this practice test" tone="cloud">
          <ol>
            <li>
              <strong>Take one timed exam cold.</strong> Start in the Timed exam tab and answer all 60 without notes. Flag questions you guess on. The clock runs for
              two hours and keeps running if you reload, and the exam submits itself when time is up.
            </li>
            <li>
              <strong>Read every missed question.</strong> Your results show your score against the 70% line, a breakdown by knowledge area, and each missed question
              with the correct answer, a short explanation and the FAA source.
            </li>
            <li>
              <strong>Drill your weakest area.</strong> Practice by area gives you one question at a time with instant feedback and no clock. Go to the linked source
              when an explanation does not click; the rule text is usually short.
            </li>
            <li>
              <strong>Retake and watch the trend.</strong> Each exam draws a new mix of questions and shuffles the answer order, so you are tested on the rule rather
              than on remembering that the answer was B. Your scores tab tracks past exams and your accuracy per area in this browser.
            </li>
          </ol>
          <p>
            Many pilots aim to score comfortably above 70% on practice exams before booking the real test, because the FAA&apos;s question pool is larger than any
            practice bank and includes chart figures.
          </p>
        </Guide>

        <Guide title="Study tips that help on test day">
          <ul>
            <li>
              <strong>Learn the numbers cold.</strong> 400 feet AGL, or 400 feet above a structure you stay within 400 feet of; 87 knots (100 mph); 3 statute miles of
              visibility; 500 feet below and 2,000 feet horizontally from clouds; 10 calendar days to report an accident over the $500 damage threshold or with serious
              injury. All of them are in Part 107 itself.
            </li>
            <li>
              <strong>Use the FAA&apos;s free materials first.</strong> The <Ext href={STUDY_GUIDE_URL}>Remote Pilot Study Guide</Ext>, the ACS, and the{" "}
              <Ext href={PHAK}>Pilot&apos;s Handbook of Aeronautical Knowledge</Ext> cover everything on the test. The FAA also posts sample questions on its{" "}
              <Ext href={FAA_SAMPLE_TESTS}>airman testing page</Ext>.
            </li>
            <li>
              <strong>Practice weather codes.</strong> Decoding METARs and TAFs is quick points once you know the order of the groups. Read a few real reports for
              airports near you each day.
            </li>
            <li>
              <strong>Know which airspace needs authorization.</strong> Class B, C, D and the surface area of Class E around an airport need ATC approval, usually through{" "}
              <Link href="/glossary#laanc">LAANC</Link>. Class G does not.
            </li>
            <li>
              <strong>Plan a short, focused study window.</strong> ShootPortal&apos;s founder, Jackson Bridges, studied for 1 to 2 weeks and scored 92 on the test
              (70 needed). Our <Link href="/blog/part-107-study-guide">Part 107 study guide</Link> has a two-week plan, and{" "}
              <Link href="/blog/how-to-get-part-107-license">how to get your Part 107 license</Link> walks through IACRA, scheduling and the certificate.
            </li>
          </ul>
          <p>
            New to the terms? The <Link href="/glossary#part-107">Part 107 glossary entry</Link> is a one-paragraph refresher on what the rule covers.
          </p>
        </Guide>

        <Guide title="About these questions" tone="cloud">
          <p>
            This is an unofficial practice tool. The {total} questions were written for ShootPortal from primary FAA sources and are not copied from the FAA sample test
            or any other question bank. Each one names its source, such as a section of <Ext href={ECFR_107_URL}>14 CFR Part 107</Ext>, the Remote Pilot Study Guide
            (FAA-G-8082-22), AC 107-2A, the ACS or an FAA.gov page, so you can read the original wording.
          </p>
          <p>
            The FAA updates rules, advisory circulars and the test over time. The questions were last checked on {CHECKED}. If something here disagrees with the current
            FAA text, the FAA text wins.
          </p>
        </Guide>

        <Section eyebrow="FAQ" title="Part 107 test questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["drone-pricing"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:part-107-test:final"
            ctx={ctx}
            title="Certified and ready for paid flights?"
            body="ShootPortal runs the business side of drone work: estimates with travel fees, flight times clients accept, video review, deposits and card payments, and delivery in your branded portal."
            secondary={{ href: "/drone-business-management-software", label: "Drone business software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}

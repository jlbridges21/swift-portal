/**
 * Original Part 107 practice questions for /tools/part-107-practice-test.
 *
 * Written for ShootPortal from the primary FAA sources linked on each question (14 CFR parts 48,
 * 89 and 107 on eCFR, the Remote Pilot Study Guide FAA-G-8082-22, AC 107-2A, the Pilot's
 * Handbook of Aeronautical Knowledge and FAA.gov pages). None are copied from the FAA sample test
 * or any other question bank. Three options each, one correct, like the FAA knowledge test.
 *
 * Areas and weightings follow the Remote Pilot Airman Certification Standards (FAA-S-ACS-10B,
 * Appendix 1). Questions flagged `review: true` are ones a human should double-check against the
 * source before relying on them. Rules change: re-verify against eCFR when the FAA amends Part 107.
 *
 * Pure data, no React, so it can be imported by the client component and by tests.
 */

export type Part107Area = "regulations" | "airspace" | "weather" | "loading" | "operations";

export type Part107Source = { label: string; url: string };

export type Part107Question = {
  id: string;
  area: Part107Area;
  stem: string;
  options: readonly [string, string, string];
  /** Index into `options` of the single correct answer. */
  answer: 0 | 1 | 2;
  explanation: string;
  source: Part107Source;
  /** A human should double-check this one against its source. */
  review?: true;
};

export const ACS_URL = "https://www.faa.gov/sites/faa.gov/files/training_testing/testing/acs/uas_acs.pdf";
export const STUDY_GUIDE_URL = "https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf";
export const ECFR_107_URL = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107";
const AC_107_2A = "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_107-2A.pdf";
const CHART_GUIDE = "https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/";
const LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const FACILITY_MAPS = "https://www.faa.gov/uas/commercial_operators/uas_facility_maps";
const REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const REMOTE_ID = "https://www.faa.gov/uas/getting_started/remote_id";
const WAIVERS = "https://www.faa.gov/uas/commercial_operators/part_107_waivers";
const PACKSAFE = "https://www.faa.gov/hazmat/packsafe/lithium-batteries";

const PHAK: Record<number, { file: string; title: string }> = {
  2: { file: "04_phak_ch2.pdf", title: "Aeronautical Decision-Making" },
  10: { file: "12_phak_ch10.pdf", title: "Weight and Balance" },
  11: { file: "13_phak_ch11.pdf", title: "Aircraft Performance" },
  12: { file: "14_phak_ch12.pdf", title: "Weather Theory" },
  13: { file: "15_phak_ch13.pdf", title: "Aviation Weather Services" },
  14: { file: "16_phak_ch14.pdf", title: "Airport Operations" },
  15: { file: "17_phak_ch15.pdf", title: "Airspace" },
  17: { file: "19_phak_ch17.pdf", title: "Aeromedical Factors" },
};

/** Part 107 subparts: A 107.1 to 107.9, B 107.11 to 107.51, C 107.52 to 107.79, D 107.100 to 107.165, E 107.200 to 107.205. */
function subpart(n: number): string {
  if (n < 11) return "A";
  if (n < 52) return "B";
  if (n < 100) return "C";
  if (n < 200) return "D";
  return "E";
}

const r107 = (n: number, para = ""): Part107Source => ({ label: `14 CFR 107.${n}${para}`, url: `${ECFR_107_URL}/subpart-${subpart(n)}/section-107.${n}` });
const cfr = (part: number, n: number, para = ""): Part107Source => ({ label: `14 CFR ${part}.${n}${para}`, url: `https://www.ecfr.gov/current/title-14/section-${part}.${n}` });
const sg = (ch: string): Part107Source => ({ label: `FAA Remote Pilot Study Guide (FAA-G-8082-22), chapter ${ch}`, url: STUDY_GUIDE_URL });
const ac = (para: string): Part107Source => ({ label: `FAA Advisory Circular 107-2A, ${para}`, url: AC_107_2A });
const acs = (code: string): Part107Source => ({ label: `Remote Pilot ACS (FAA-S-ACS-10B), ${code}`, url: ACS_URL });
const phak = (ch: number): Part107Source => ({
  label: `FAA Pilot's Handbook of Aeronautical Knowledge, chapter ${ch}: ${PHAK[ch].title}`,
  url: `https://www.faa.gov/sites/faa.gov/files/${PHAK[ch].file}`,
});
const page = (label: string, url: string): Part107Source => ({ label, url });

type Draft = Omit<Part107Question, "area">;
const inArea = (area: Part107Area, list: Draft[]): Part107Question[] => list.map((q) => ({ ...q, area }));

/* ------------------------------------------------------------------------------------------ */
/* I. Regulations (15 to 25% of the test)                                                      */
/* ------------------------------------------------------------------------------------------ */

const REGULATIONS = inArea("regulations", [
  {
    id: "reg-01",
    stem: "Under Part 107, what is the weight limit for a small unmanned aircraft?",
    options: [
      "Less than 55 pounds at takeoff, including everything on board or attached",
      "55 pounds or less, not counting a detachable payload",
      "Less than 55 kilograms at takeoff",
    ],
    answer: 0,
    explanation: "A small unmanned aircraft weighs less than 55 pounds on takeoff, and the weight includes everything on board or otherwise attached, such as a camera or payload.",
    source: r107(3),
  },
  {
    id: "reg-02",
    stem: "What is the maximum groundspeed a small unmanned aircraft may fly under Part 107 without a waiver?",
    options: ["100 knots", "87 knots (100 mph)", "87 mph (76 knots)"],
    answer: 1,
    explanation: "Groundspeed may not exceed 87 knots, which is 100 miles per hour.",
    source: r107(51, "(a)"),
  },
  {
    id: "reg-03",
    stem: "You are inspecting a 300-foot radio tower and stay within 400 feet of it horizontally. Without a waiver, what is the highest you may fly?",
    options: ["400 feet AGL", "500 feet AGL", "700 feet AGL"],
    answer: 2,
    explanation:
      "Within a 400-foot radius of a structure you may fly up to 400 feet above the structure's immediate uppermost limit. 300 feet plus 400 feet is 700 feet AGL.",
    source: r107(51, "(b)"),
  },
  {
    id: "reg-04",
    stem: "Measured from your control station, how much flight visibility do you need before you can fly?",
    options: ["At least 3 statute miles", "At least 1 statute mile", "At least 5 statute miles"],
    answer: 0,
    explanation:
      "Minimum flight visibility, as observed from the location of the control station, is 3 statute miles. Flight visibility is the average slant distance at which prominent objects can be seen and identified.",
    source: r107(51, "(c)"),
  },
  {
    id: "reg-05",
    stem: "Clouds over your site have a base of 700 feet AGL. What is the highest altitude you can fly and still meet the cloud clearance rule?",
    options: ["400 feet AGL", "200 feet AGL", "300 feet AGL"],
    answer: 1,
    explanation: "You must stay at least 500 feet below clouds. With a 700-foot cloud base, that leaves 200 feet AGL as your ceiling.",
    source: r107(51, "(d)"),
  },
  {
    id: "reg-06",
    stem: "What is the minimum horizontal distance a small unmanned aircraft must keep from clouds?",
    options: ["500 feet", "1,000 feet", "2,000 feet"],
    answer: 2,
    explanation: "The aircraft must remain at least 500 feet below and 2,000 feet horizontally from any cloud.",
    source: r107(51, "(d)"),
  },
  {
    id: "reg-07",
    stem: "A Part 107 flight results in a person losing consciousness. How soon must the remote pilot in command report it to the FAA?",
    options: ["Within 10 calendar days", "Within 30 calendar days", "Within 24 hours"],
    answer: 0,
    explanation: "Any operation involving serious injury or any loss of consciousness must be reported to the FAA no later than 10 calendar days after the operation.",
    source: r107(9),
  },
  {
    id: "reg-08",
    stem: "Your drone clips a fence. The fence repair is estimated at $420, and fixing the drone will cost $900. Must you report this to the FAA?",
    options: [
      "Yes, because the total cost of all damage is over $500",
      "No, because damage to the drone itself does not count and the fence repair is $500 or less",
      "Yes, because any property damage must be reported",
    ],
    answer: 1,
    explanation:
      "The reporting threshold applies to property other than the small unmanned aircraft. A report is not required when the repair cost, including materials and labor, does not exceed $500.",
    source: r107(9, "(b)"),
  },
  {
    id: "reg-09",
    stem: "A client without a remote pilot certificate asks to fly your drone for a minute during a Part 107 job. When is that allowed?",
    options: [
      "Only if they are acting as your visual observer",
      "Only under the direct supervision of a remote pilot in command who can immediately take direct control",
      "Never, because only certificated pilots may touch the controls",
    ],
    answer: 1,
    explanation:
      "A person without a certificate may manipulate the controls only under the direct supervision of a remote pilot in command who has the ability to immediately take direct control of the flight.",
    source: r107(12, "(a)(2)"),
  },
  {
    id: "reg-10",
    stem: "Which of these people may ask to inspect your remote pilot certificate and identification?",
    options: ["Only an FAA inspector", "A local police officer", "The owner of the property you are flying over"],
    answer: 1,
    explanation:
      "You must present your certificate and ID on request from the FAA, an authorized NTSB representative, any federal, state, or local law enforcement officer, or an authorized TSA representative.",
    source: r107(7, "(a)(2)"),
  },
  {
    id: "reg-11",
    stem: "You will fly a 0.4-pound drone for paid real estate work under Part 107. Does it need to be registered with the FAA?",
    options: [
      "Yes, because the 0.55-pound exception applies only to limited recreational flying",
      "No, because it weighs less than 0.55 pounds",
      "Only if it will fly over people",
    ],
    answer: 0,
    explanation:
      "The exception for aircraft of 0.55 pounds or less applies only to aircraft operated exclusively under the recreational statute (49 U.S.C. 44809). A drone flown under Part 107 must be registered regardless of weight.",
    source: cfr(48, 15),
  },
  {
    id: "reg-12",
    stem: "How long is a Part 107 drone registration valid before it must be renewed?",
    options: ["1 year", "2 years", "3 years"],
    answer: 2,
    explanation: "A small unmanned aircraft Certificate of Aircraft Registration expires 3 years after the date of issue unless it is renewed.",
    source: cfr(48, 100, "(c)"),
  },
  {
    id: "reg-13",
    stem: "Where must the registration number (unique identifier) be displayed on a small unmanned aircraft?",
    options: ["Inside the battery compartment", "Legibly on an external surface of the aircraft", "On the remote controller"],
    answer: 1,
    explanation: "The unique identifier must be legible, securely affixed for the whole operation, and displayed on an external surface of the aircraft.",
    source: cfr(48, 205),
  },
  {
    id: "reg-14",
    stem: "To keep exercising the privileges of a remote pilot certificate, how often must you pass a knowledge test or complete recurrent training?",
    options: ["Within the previous 12 calendar months", "Within the previous 24 calendar months", "Within the previous 36 calendar months"],
    answer: 1,
    explanation: "Aeronautical knowledge recency requires an initial test or recurrent training within the previous 24 calendar months.",
    source: r107(65),
  },
  {
    id: "reg-15",
    stem: "What is the minimum age to be eligible for a remote pilot certificate with a small UAS rating?",
    options: ["14 years old", "16 years old", "18 years old"],
    answer: 1,
    explanation:
      "Applicants must be at least 16 to hold the certificate. The ACS notes you can take the knowledge test at 14, but the certificate itself requires age 16.",
    source: r107(61, "(a)"),
  },
  {
    id: "reg-16",
    stem: "An applicant fails the remote pilot knowledge test. When may they take it again?",
    options: ["After 14 calendar days", "After 30 calendar days", "The next day, with an instructor endorsement"],
    answer: 0,
    explanation: "An applicant who fails may not reapply for the test for 14 calendar days. The ACS adds that no instructor endorsement is needed to retest.",
    source: r107(71),
  },
  {
    id: "reg-17",
    stem: "You had a beer at a 6 p.m. dinner. Under the alcohol rules Part 107 adopts, what is the earliest you could act as remote pilot in command?",
    options: ["10 p.m. the same evening", "2 a.m., if your blood alcohol is below 0.04 percent", "6 p.m. the next day"],
    answer: 1,
    explanation:
      "Part 107 applies 14 CFR 91.17: no acting as a crewmember within 8 hours of drinking alcohol, while under the influence, or with a blood alcohol concentration of 0.04 percent or more.",
    source: sg("9"),
  },
  {
    id: "reg-18",
    stem: "A conviction for violating a federal or state drug law can be grounds for denying an application for a remote pilot certificate for how long?",
    options: ["Up to 1 year after the date of final conviction", "Up to 6 months after the date of final conviction", "Permanently"],
    answer: 0,
    explanation: "A drug-related conviction is grounds for denial of an application for up to 1 year after the final conviction, or for suspension or revocation of a certificate.",
    source: r107(57),
  },
  {
    id: "reg-19",
    stem: "You moved to a new permanent mailing address. How long can you keep using your remote pilot certificate before you must notify the FAA?",
    options: ["14 days", "30 days", "60 days"],
    answer: 1,
    explanation: "After 30 days from the change of permanent mailing address you may not exercise the certificate's privileges until you notify the FAA.",
    source: r107(77, "(c)"),
  },
  {
    id: "reg-20",
    stem: "A temporary remote pilot certificate is issued for up to how long?",
    options: ["60 calendar days", "90 calendar days", "120 calendar days"],
    answer: 2,
    explanation: "A temporary certificate is issued for up to 120 calendar days, and it ends sooner if the permanent certificate arrives or the application is denied.",
    source: r107(64),
  },
  {
    id: "reg-21",
    stem: "When may you operate a small UAS from a moving car without a waiver?",
    options: [
      "Never, under any conditions",
      "Whenever a second person is driving",
      "Only over a sparsely populated area, and not while carrying another person's property for compensation",
    ],
    answer: 2,
    explanation:
      "Operating from a moving land or water-borne vehicle is allowed only over a sparsely populated area and when the aircraft is not transporting another person's property for compensation or hire. Operating from a moving aircraft is not allowed.",
    source: r107(25),
  },
  {
    id: "reg-22",
    stem: "Outside Alaska, when does evening civil twilight end for Part 107 purposes?",
    options: ["30 minutes after official sunset", "60 minutes after official sunset", "When the first stars become visible"],
    answer: 0,
    explanation: "Except in Alaska, evening civil twilight begins at official sunset and ends 30 minutes after official sunset.",
    source: r107(29, "(c)"),
  },
  {
    id: "reg-23",
    stem: "What equipment does Part 107 require on the aircraft to fly during civil twilight?",
    options: [
      "Anti-collision lighting visible for at least 3 statute miles",
      "Red and green position lights visible for at least 1 statute mile",
      "No lighting, because civil twilight counts as daytime",
    ],
    answer: 0,
    explanation: "Flight during civil twilight requires lighted anti-collision lighting visible for at least 3 statute miles with a flash rate sufficient to avoid a collision.",
    source: r107(29, "(b)"),
  },
  {
    id: "reg-24",
    stem: "Without a waiver, what must be true before a remote pilot may fly at night?",
    options: [
      "The pilot has an FAA night waiver and a visual observer",
      "The pilot passed an initial test or completed training under 107.65 after April 6, 2021, and the aircraft has anti-collision lighting visible for 3 statute miles",
      "The aircraft stays below 200 feet AGL and within 1,000 feet of the pilot",
    ],
    answer: 1,
    explanation:
      "Night flight needs both: an initial knowledge test or training completed after April 6, 2021, and lighted anti-collision lighting visible for at least 3 statute miles.",
    source: r107(29, "(a)"),
  },
  {
    id: "reg-25",
    stem: "During a night flight, glare from your anti-collision light is affecting your crew's view. What does Part 107 let you do?",
    options: [
      "Turn the light off until the glare stops",
      "Reduce its intensity, but not extinguish it, if that is in the interest of safety",
      "Nothing; the light must stay at full intensity",
    ],
    answer: 1,
    explanation: "The remote pilot in command may reduce the intensity of the anti-collision lighting if it is in the interest of safety, but may not extinguish it.",
    source: r107(29, "(a)(2)"),
  },
  {
    id: "reg-26",
    stem: "You are using a visual observer (VO). Which statement about visual line of sight is correct?",
    options: [
      "The VO may be the one who keeps the aircraft in sight, as long as the VO can see it throughout the flight",
      "Both the remote pilot and the VO must keep the aircraft in sight at all times",
      "The VO must use binoculars so the remote pilot can watch the screen",
    ],
    answer: 0,
    explanation:
      "The required visual capability must be exercised throughout the flight either by the remote pilot in command and the person manipulating the controls, or by a visual observer.",
    source: r107(31, "(b)"),
  },
  {
    id: "reg-27",
    stem: "Which of these satisfies the Part 107 visual line of sight requirement?",
    options: ["Watching the live video feed on the controller screen", "Seeing the aircraft with your own eyes, wearing prescription glasses if needed", "Following the aircraft through binoculars for the whole flight"],
    answer: 1,
    explanation:
      "Visual line of sight must be kept with vision unaided by any device other than corrective lenses. AC 107-2A says binoculars may be used only momentarily.",
    source: r107(31, "(a)"),
  },
  {
    id: "reg-28",
    stem: "A remote pilot, a visual observer, and the person on the controls are working together. What does Part 107 require of their communication?",
    options: [
      "They must maintain effective communication with each other at all times",
      "They must use aviation radios on the airport's CTAF",
      "They only need to communicate if the aircraft leaves line of sight",
    ],
    answer: 0,
    explanation: "When a visual observer is used, the remote pilot in command, the person manipulating the controls, and the VO must maintain effective communication at all times.",
    source: r107(33, "(a)"),
  },
  {
    id: "reg-29",
    stem: "Can one remote pilot fly two drones at the same time for a mapping job without a waiver?",
    options: ["Yes, if both are on automated flight plans", "Yes, if a visual observer watches the second drone", "No, a person may not operate more than one unmanned aircraft at a time"],
    answer: 2,
    explanation: "A person may not manipulate the controls or act as remote pilot in command or visual observer for more than one unmanned aircraft at the same time. Automation does not change this.",
    source: r107(35),
  },
  {
    id: "reg-30",
    stem: "What does Part 107 say about carrying hazardous material on a small unmanned aircraft?",
    options: ["It is allowed in quantities under 5 pounds", "It is allowed with a waiver from the FAA", "A small unmanned aircraft may not carry hazardous material"],
    answer: 2,
    explanation: "A small unmanned aircraft may not carry hazardous material as defined in 49 CFR 171.8. This rule is not on the list of regulations that can be waived.",
    source: r107(36),
  },
  {
    id: "reg-31",
    stem: "A helicopter approaches your work area at low altitude. What does the right-of-way rule require?",
    options: [
      "The helicopter must yield because your drone was there first",
      "Your drone must give way and may not pass over, under, or ahead of the helicopter unless well clear",
      "You may continue as long as you stay below 400 feet AGL",
    ],
    answer: 1,
    explanation:
      "A small unmanned aircraft must yield the right of way to all aircraft, airborne vehicles, and launch and reentry vehicles, and may not pass over, under, or ahead of them unless well clear.",
    source: r107(37, "(a)"),
  },
  {
    id: "reg-32",
    stem: "Your aircraft does not qualify for any operations-over-people category. Over whom may you still fly?",
    options: [
      "Anyone, if you stay above 100 feet AGL",
      "A person directly participating in the operation, or a person under a covered structure or inside a stationary vehicle",
      "Only people who have signed a written waiver",
    ],
    answer: 1,
    explanation:
      "Without meeting a Subpart D category, flight over a person is allowed only if that person is directly participating, or is under a covered structure or inside a stationary vehicle that gives reasonable protection.",
    source: r107(39),
  },
  {
    id: "reg-33",
    stem: "Which aircraft qualifies for Category 1 operations over people?",
    options: [
      "One that weighs 0.55 pounds or less, including attachments, and has no exposed rotating parts that would lacerate skin",
      "Any aircraft under 2 pounds with propeller guards",
      "One that is listed on an FAA-accepted declaration of compliance",
    ],
    answer: 0,
    explanation: "Category 1 requires 0.55 pounds or less on takeoff and throughout the flight, including everything attached, and no exposed rotating parts that would lacerate human skin.",
    source: r107(110),
  },
  {
    id: "reg-34",
    stem: "To be eligible for Category 3 operations over people, an aircraft must not cause injury equal to or greater than a transfer of how much kinetic energy from a rigid object?",
    options: ["11 foot-pounds", "25 foot-pounds", "55 foot-pounds"],
    answer: 1,
    explanation: "Category 3 uses a 25 foot-pound threshold. Category 2 uses 11 foot-pounds.",
    source: r107(130, "(a)(1)"),
  },
  {
    id: "reg-35",
    stem: "Which of these is never allowed under Category 3 operations over people?",
    options: [
      "Flying over open-air assemblies of people",
      "Flying over a closed site where everyone has been told a drone may fly over them",
      "Briefly passing over a person who is not participating",
    ],
    answer: 0,
    explanation:
      "Category 3 operations must not be conducted over open-air assemblies of human beings. Flight over people is allowed within a closed or restricted-access site with notice, or without sustained flight over non-participants.",
    source: r107(125),
  },
  {
    id: "reg-36",
    stem: "Under Category 1, 2, or 4, what else is required for sustained flight over an open-air assembly of people?",
    options: [
      "The operation must meet the Remote ID requirements of 14 CFR 89.110 or 89.115(a)",
      "The aircraft must stay above 200 feet AGL",
      "A second remote pilot must act as visual observer",
    ],
    answer: 0,
    explanation:
      "Sustained flight over open-air assemblies under Categories 1, 2, and 4 is allowed only if the operation meets the standard Remote ID or broadcast module requirements in Part 89.",
    source: r107(110, "(b)"),
  },
  {
    id: "reg-37",
    stem: "What must an aircraft have to be eligible for Category 4 operations over people?",
    options: ["A declaration of compliance and a Category 4 label", "An airworthiness certificate issued under Part 21", "A weight under 25 pounds"],
    answer: 1,
    explanation: "Category 4 requires an airworthiness certificate issued under Part 21 and operation within the approved operating limitations.",
    source: r107(140, "(b)"),
  },
  {
    id: "reg-38",
    stem: "Before an over-people flight, you notice the Category 2 label on your aircraft has peeled off. What must you do?",
    options: [
      "Ground the aircraft until the manufacturer replaces it",
      "Label the aircraft yourself, in English, legibly and prominently, before flying over people",
      "Nothing, as long as you carry the declaration of compliance",
    ],
    answer: 1,
    explanation:
      "If a Category 2 or 3 label is damaged, destroyed, or missing, the remote pilot in command must relabel the aircraft in English so it is legible, prominent, and stays on for the operation.",
    source: r107(135),
  },
  {
    id: "reg-39",
    stem: "Which Part 107 rule is not on the list of regulations the FAA can waive?",
    options: ["107.29, anti-collision lighting at night", "107.35, operating multiple aircraft", "107.36, carriage of hazardous material"],
    answer: 2,
    explanation: "Section 107.205 lists the waivable rules. It includes 107.29(a)(2) and (b) and 107.35, but not 107.36.",
    source: r107(205),
  },
  {
    id: "reg-40",
    stem: "A battery begins to smoke mid-flight and you must deviate from a Part 107 rule to land safely. What is required afterward?",
    options: [
      "A written report to the FAA within 10 days in every case",
      "A written report of the deviation if the FAA requests one",
      "Nothing; emergency deviations never need to be reported",
    ],
    answer: 1,
    explanation:
      "In an in-flight emergency you may deviate from any Part 107 rule to the extent needed. You must send a written report of the deviation if the Administrator requests it.",
    source: r107(21),
  },
  {
    id: "reg-41",
    stem: "Before flight, who must the remote pilot in command brief on operating conditions, emergency procedures, contingency procedures, roles, and hazards?",
    options: ["Only the visual observer", "All persons directly participating in the operation", "Everyone within 500 feet of the takeoff point"],
    answer: 1,
    explanation: "The preflight rule requires the remote pilot in command to ensure all persons directly participating are informed of these items.",
    source: r107(49, "(b)"),
  },
  {
    id: "reg-42",
    stem: "Without specific FAA authorization, which equipment may not be on or transmitting during a Part 107 flight?",
    options: ["A Remote ID broadcast module", "ADS-B Out in transmit mode", "Anti-collision lights"],
    answer: 1,
    explanation: "Part 107 prohibits operating with a transponder on or with ADS-B Out equipment in transmit mode unless the Administrator authorizes it.",
    source: r107(53),
  },
  {
    id: "reg-43",
    stem: "Your older drone meets Remote ID with an add-on broadcast module. Which location does the module broadcast besides the aircraft's own position?",
    options: ["The location of the control station", "The takeoff location", "The location of the nearest airport"],
    answer: 1,
    explanation:
      "A broadcast module sends the aircraft's identity, position, altitude, and velocity, plus the takeoff location and altitude. Standard Remote ID aircraft broadcast the control station location instead.",
    source: cfr(89, 315),
  },
  {
    id: "reg-44",
    stem: "During a flight, your standard Remote ID drone warns that it has stopped broadcasting. What must you do?",
    options: ["Land as soon as practicable", "Finish the job and fix it before the next flight", "Climb to improve the signal"],
    answer: 0,
    explanation: "If a standard Remote ID aircraft is no longer broadcasting the required message elements, the person on the controls must land as soon as practicable.",
    source: cfr(89, 110, "(a)(2)"),
  },
  {
    id: "reg-45",
    stem: "Where may a drone without any Remote ID equipment be flown?",
    options: [
      "Anywhere in Class G airspace below 400 feet AGL",
      "Only within an FAA-Recognized Identification Area (FRIA), within visual line of sight",
      "Anywhere, if it weighs under 55 pounds",
    ],
    answer: 1,
    explanation: "Drones without Remote ID equipment must operate within visual line of sight and within an FAA-Recognized Identification Area.",
    source: page("FAA: Remote Identification of Drones", REMOTE_ID),
  },
  {
    id: "reg-46",
    stem: "What does Part 107 say about dropping an object from a small unmanned aircraft?",
    options: [
      "It is prohibited in all cases",
      "It is allowed only with a waiver",
      "It is allowed if it does not create an undue hazard to persons or property",
    ],
    answer: 2,
    explanation: "Part 107 prohibits allowing an object to be dropped in a manner that creates an undue hazard to persons or property.",
    source: r107(23, "(b)"),
  },
  {
    id: "reg-47",
    stem: "You hold a Part 61 private pilot certificate and a current flight review. What is your path to a remote pilot certificate?",
    options: [
      "You must still pass the initial knowledge test at a testing center",
      "You may complete the FAA's Part 107 training course instead of the knowledge test",
      "Your pilot certificate already includes small UAS privileges",
    ],
    answer: 1,
    explanation:
      "Part 61 certificate holders (other than student pilots) who meet the flight review requirements of 61.56 may complete training covering the 107.74 areas instead of passing the initial test.",
    source: r107(61, "(d)(2)"),
  },
  {
    id: "reg-48",
    stem: "An applicant is caught using unauthorized notes during the knowledge test. What can follow?",
    options: [
      "A 14-day wait before retesting",
      "A ban of 1 year from applying for any certificate or taking any test, and possible suspension or revocation of certificates held",
      "A written warning on the first offense",
    ],
    answer: 1,
    explanation: "Cheating bars the applicant for 1 year from applying for any certificate, rating, or authorization or taking any test, and certificates held may be suspended or revoked.",
    source: r107(69),
  },
  {
    id: "reg-49",
    stem: "Who is the final authority as to the operation of a small UAS?",
    options: ["The person manipulating the flight controls", "The client who hired the operation", "The remote pilot in command"],
    answer: 2,
    explanation: "The remote pilot in command is directly responsible for, and is the final authority as to, the operation of the small unmanned aircraft system.",
    source: r107(19, "(b)"),
  },
  {
    id: "reg-50",
    stem: "Which statement about a pilot's medical condition is correct under Part 107?",
    options: [
      "A remote pilot needs an FAA medical certificate",
      "No one may act as remote pilot or visual observer if they know or have reason to know of a condition that would interfere with safe operation",
      "Medical rules apply only to the remote pilot, not to the visual observer",
    ],
    answer: 1,
    explanation: "Part 107 has no medical certificate, but no person may fly, act as remote pilot in command, or act as VO if they know or have reason to know of a condition that would interfere with safe operation.",
    source: r107(17),
  },
  {
    id: "reg-51",
    stem: "Before an automated mapping flight, what must the remote pilot in command be able to do during the flight?",
    options: [
      "Nothing, once the flight plan is uploaded",
      "Direct the aircraft, for example to change course or land, to stay in compliance with the rules",
      "Monitor battery level only",
    ],
    answer: 1,
    explanation:
      "The remote pilot in command must have the ability to direct the aircraft to ensure compliance. AC 107-2A says that can be through manual control or commands such as land now or return to home.",
    source: r107(19, "(e)"),
  },
  {
    id: "reg-52",
    stem: "Which of these must a remote pilot in command check before every flight?",
    options: [
      "That the small UAS is in a condition for safe operation",
      "That the aircraft's annual inspection is current",
      "That a mechanic has signed the logbook",
    ],
    answer: 0,
    explanation: "Before each flight the remote pilot in command must check the small UAS to determine whether it is in a condition for safe operation.",
    source: r107(15, "(a)"),
  },
]);

/* ------------------------------------------------------------------------------------------ */
/* II. Airspace classification and operating requirements (15 to 25%)                         */
/* ------------------------------------------------------------------------------------------ */

const AIRSPACE = inArea("airspace", [
  {
    id: "air-01",
    stem: "In which airspace does a Part 107 flight need prior authorization from Air Traffic Control?",
    options: ["Class G", "Class E that begins 700 feet above the ground", "Class D"],
    answer: 2,
    explanation:
      "Prior ATC authorization is required in Class B, C, and D airspace and within the lateral boundaries of the surface area of Class E designated for an airport.",
    source: r107(41),
  },
  {
    id: "air-02",
    stem: "Your job site is inside Class E airspace that extends down to the surface around a small airport. What do you need before flying at 200 feet AGL?",
    options: ["Nothing, because Class E never requires authorization", "Prior ATC authorization", "Only a call to the airport manager"],
    answer: 1,
    explanation: "The surface area of Class E designated for an airport is one of the areas in 107.41 that needs prior ATC authorization.",
    source: r107(41),
  },
  {
    id: "air-03",
    stem: "Over your site, Class E airspace begins at 700 feet AGL and there is no surface area. Do you need ATC authorization to fly at 350 feet AGL?",
    options: [
      "Yes, because Class E is controlled airspace",
      "No, because below the Class E floor you are in Class G airspace",
      "Yes, unless you stay within 1 mile of your takeoff point",
    ],
    answer: 1,
    explanation:
      "Class G extends from the surface up to the base of the overlying Class E. At 350 feet you are in Class G, which does not require ATC authorization.",
    source: sg("2"),
  },
  {
    id: "air-04",
    stem: "Which description fits Class G airspace?",
    options: [
      "Controlled airspace from the surface to 2,500 feet above airport elevation",
      "Uncontrolled airspace not designated as Class A, B, C, D, or E",
      "Airspace above 18,000 feet MSL",
    ],
    answer: 1,
    explanation: "Class G is the portion of airspace not designated as Class A, B, C, D, or E. It extends from the surface to the base of the overlying Class E.",
    source: sg("2"),
  },
  {
    id: "air-05",
    stem: "Which airspace class surrounds the nation's busiest airports and is often shaped like an upside-down wedding cake?",
    options: ["Class B", "Class C", "Class D"],
    answer: 0,
    explanation: "Class B generally runs from the surface to 10,000 feet MSL around the busiest airports, with a surface area and two or more layers.",
    source: sg("2"),
  },
  {
    id: "air-06",
    stem: "What are the usual dimensions of the surface area of Class C airspace?",
    options: [
      "A 5 nautical mile radius from the surface to 4,000 feet above airport elevation",
      "A 10 nautical mile radius from the surface to 10,000 feet MSL",
      "A 2 statute mile radius from the surface to 2,500 feet above airport elevation",
    ],
    answer: 0,
    explanation: "Class C usually has a 5 NM surface area and a 10 NM outer circle, extending to 4,000 feet above airport elevation.",
    source: sg("2"),
  },
  {
    id: "air-07",
    stem: "In a typical Class C airspace, where is the outer circle (shelf)?",
    options: [
      "A 10 nautical mile radius from 1,200 to 4,000 feet above airport elevation",
      "A 5 nautical mile radius from the surface to 1,200 feet",
      "A 20 nautical mile radius from 700 to 2,500 feet",
    ],
    answer: 0,
    explanation: "The usual Class C outer circle has a 10 NM radius and extends from 1,200 feet to 4,000 feet above airport elevation.",
    source: sg("2"),
  },
  {
    id: "air-08",
    stem: "Class D airspace generally extends from the surface to what height around an airport with an operating control tower?",
    options: ["1,200 feet above airport elevation", "2,500 feet above airport elevation", "4,000 feet above airport elevation"],
    answer: 1,
    explanation: "Class D is generally from the surface to 2,500 feet above airport elevation, charted in MSL, around airports with an operational control tower.",
    source: sg("2"),
  },
  {
    id: "air-09",
    stem: "Federal airways, shown as blue lines on sectional charts, are usually Class E airspace starting at what height?",
    options: ["The surface", "700 feet AGL", "1,200 feet AGL"],
    answer: 2,
    explanation: "Federal airways are usually Class E from 1,200 feet AGL up to, but not including, 18,000 feet MSL.",
    source: sg("2"),
  },
  {
    id: "air-10",
    stem: "Class A airspace begins at what altitude?",
    options: ["10,000 feet MSL", "14,500 feet MSL", "18,000 feet MSL"],
    answer: 2,
    explanation: "Class E typically extends up to, but not including, 18,000 feet MSL, which is the lower limit of Class A.",
    source: phak(15),
  },
  {
    id: "air-11",
    stem: "On an aeronautical chart, an area labeled P-56 is what kind of airspace?",
    options: ["A prohibited area", "A parachute jump area", "A protected wildlife area"],
    answer: 0,
    explanation: "Prohibited areas are charted as a P followed by a number. Flight of aircraft is prohibited within them for security or national welfare reasons.",
    source: sg("2"),
  },
  {
    id: "air-12",
    stem: "You are asked to fly a job inside an active restricted area. What do you need?",
    options: [
      "Permission from the using or controlling agency",
      "Nothing, if you stay below 400 feet AGL",
      "A LAANC authorization",
    ],
    answer: 0,
    explanation:
      "No person may operate in prohibited or restricted areas unless they have permission from the using or controlling agency. Restricted areas often contain invisible hazards such as artillery firing.",
    source: r107(45),
  },
  {
    id: "air-13",
    stem: "Which special use airspace extends from 3 nautical miles outward from the U.S. coast and warns of hazardous activity?",
    options: ["An alert area", "A warning area", "A military operations area"],
    answer: 1,
    explanation: "Warning areas start 3 NM outward from the coast, can be over domestic or international waters, and are charted with a W and a number.",
    source: sg("2"),
  },
  {
    id: "air-14",
    stem: "What is the purpose of a military operations area (MOA)?",
    options: [
      "To separate certain military training activities from IFR traffic",
      "To prohibit all civil aircraft",
      "To mark areas where military aircraft refuel",
    ],
    answer: 0,
    explanation:
      "MOAs have defined vertical and lateral limits to separate certain military training activities from IFR traffic. They are named rather than numbered, and their times and altitudes are on the chart.",
    source: sg("2"),
  },
  {
    id: "air-15",
    stem: "Inside an alert area, who is responsible for collision avoidance?",
    options: [
      "Only the military controlling agency",
      "Only aircraft taking part in the training",
      "Participating pilots and pilots transiting the area, equally",
    ],
    answer: 2,
    explanation: "Alert areas may contain a high volume of pilot training or unusual aerial activity. Participating and transiting pilots are equally responsible for collision avoidance.",
    source: sg("2"),
  },
  {
    id: "air-16",
    stem: "Why are controlled firing areas not shown on aeronautical charts?",
    options: [
      "Their activities are suspended when an aircraft might approach, so they do not require pilots to change course",
      "They are classified military locations",
      "They exist only above 18,000 feet MSL",
    ],
    answer: 0,
    explanation: "In a controlled firing area, activity stops when a spotter aircraft, radar, or ground lookout sees an aircraft approaching, so the area does not need to be charted.",
    source: sg("2"),
  },
  {
    id: "air-17",
    stem: "Near your site, a sectional chart shows a military training route labeled VR1257. What does the four-digit number tell you?",
    options: [
      "The route has no segment above 1,500 feet AGL",
      "The route has at least one segment above 1,500 feet AGL",
      "The route is flown only under instrument flight rules",
    ],
    answer: 0,
    explanation:
      "MTRs with no segment above 1,500 feet AGL use four digits. Routes with one or more segments above 1,500 feet AGL use three digits. VR means a VFR route; IR means an IFR route.",
    source: sg("2"),
  },
  {
    id: "air-18",
    stem: "Why should a remote pilot take extra care near a military training route?",
    options: [
      "Military aircraft may fly low at speeds above 250 knots",
      "Drones are banned within 5 miles of any MTR",
      "MTRs are only active at night",
    ],
    answer: 0,
    explanation: "MTRs are usually below 10,000 feet MSL for operations at speeds above 250 knots, so fast, low military traffic can appear with little warning.",
    source: sg("2"),
  },
  {
    id: "air-19",
    stem: "How does the FAA issue a temporary flight restriction (TFR)?",
    options: ["In the Chart Supplement", "Through a Flight Data Center (FDC) NOTAM", "On the next sectional chart edition"],
    answer: 1,
    explanation: "A TFR is designated by an FDC NOTAM. Part 107 requires remote pilots to comply with the TFR rules in 91.137 through 91.145 and 99.7.",
    source: sg("2"),
  },
  {
    id: "air-20",
    stem: "Which is one of the reasons the FAA establishes temporary flight restrictions?",
    options: [
      "To provide a safe environment for disaster relief aircraft",
      "To mark a newly built cell tower",
      "To show where a runway is closed for painting",
    ],
    answer: 0,
    explanation:
      "TFRs protect people and property from hazards, give disaster relief aircraft a safe environment, prevent congestion of sightseeing aircraft, and protect the President and other public figures, among other reasons.",
    source: sg("2"),
  },
  {
    id: "air-21",
    stem: "What are pilots asked to do about national security areas (NSAs)?",
    options: [
      "Get written permission from the Department of Defense",
      "Voluntarily avoid flying through them; flight may be temporarily prohibited by NOTAM",
      "Fly through them only above 2,000 feet AGL",
    ],
    answer: 1,
    explanation: "Pilots are requested to voluntarily avoid NSAs. When more security is needed, flight can be temporarily prohibited under Part 99 and announced by NOTAM.",
    source: sg("2"),
  },
  {
    id: "air-22",
    stem: "Inside a terminal radar service area (TRSA), what airspace class is the primary airport?",
    options: ["Class B", "Class C", "Class D"],
    answer: 2,
    explanation: "The primary airport within a TRSA becomes Class D airspace. The rest of the TRSA normally overlies Class E.",
    source: sg("2"),
  },
  {
    id: "air-23",
    stem: "What is a NOTAM?",
    options: [
      "Time-critical aeronautical information that is temporary or not known far enough in advance to be charted",
      "A permanent change printed on every new sectional chart",
      "A weather forecast for an airport",
    ],
    answer: 0,
    explanation: "NOTAMs carry time-critical information, such as hazards, VIP movements, or unlit obstructions, that is temporary or too recent to publish on charts.",
    source: sg("2"),
  },
  {
    id: "air-24",
    stem: "What does LAANC provide to Part 107 pilots?",
    options: [
      "Near-real-time airspace authorizations at or below 400 feet in controlled airspace near airports",
      "Waivers for flying beyond visual line of sight",
      "Permission to fly inside prohibited areas",
    ],
    answer: 0,
    explanation: "LAANC, run through FAA-approved UAS Service Suppliers, gives drone pilots access to controlled airspace at or below 400 feet, often with approval in near-real time.",
    source: page("FAA: UAS Data Exchange (LAANC)", LAANC),
  },
  {
    id: "air-25",
    stem: "A UAS Facility Map grid over your site shows 200. What does that number mean?",
    options: [
      "You may fly up to 200 feet AGL there without asking anyone",
      "The FAA may authorize flights up to 200 feet AGL there without further safety analysis; you still need an authorization",
      "The airport is 200 feet MSL in elevation",
    ],
    answer: 1,
    explanation:
      "UAS Facility Maps show the maximum altitudes the FAA may authorize without additional safety analysis. They do not authorize anything by themselves; you still request an authorization through LAANC or DroneZone.",
    source: page("FAA: UAS Facility Maps", FACILITY_MAPS),
  },
  {
    id: "air-26",
    stem: "You need to fly above the altitude shown on the UAS Facility Map, but still under 400 feet. What can a Part 107 pilot do through LAANC?",
    options: [
      "Nothing; facility map altitudes cannot be exceeded",
      "Submit a further coordination request, up to 90 days in advance",
      "Call the tower on the day of the flight",
    ],
    answer: 1,
    explanation: "Part 107 pilots can submit a further coordination request above the facility map ceiling, up to 400 feet, as early as 90 days ahead. It is coordinated manually by the FAA.",
    source: page("FAA: UAS Data Exchange (LAANC)", LAANC),
  },
  {
    id: "air-27",
    stem: "You received a LAANC authorization for tomorrow's job. Which preflight check is still your responsibility?",
    options: [
      "Nothing else; LAANC covers all restrictions",
      "Checking NOTAMs and weather and following all other airspace restrictions",
      "Calling the tower to activate the authorization",
    ],
    answer: 1,
    explanation:
      "LAANC provides airspace authorizations only. Pilots must still check NOTAMs and weather and follow all airspace restrictions. Unless the authorization says so, you do not need to call the tower.",
    source: page("FAA: UAS Data Exchange (LAANC)", LAANC),
  },
  {
    id: "air-28",
    stem: "There are no clouds in Class G airspace, but visibility from your control station is 2 statute miles in haze. May you fly under Part 107?",
    options: [
      "Yes, because Class G is uncontrolled",
      "No, because 3 statute miles of flight visibility is required in all airspace",
      "Yes, if you stay below 200 feet AGL",
    ],
    answer: 1,
    explanation: "The 3 statute mile visibility minimum in 107.51 applies in every class of airspace, including Class G.",
    source: r107(51, "(c)"),
  },
  {
    id: "air-29",
    stem: "Guy wires supporting tall antenna towers can extend about how far horizontally from the structure?",
    options: ["About 150 feet", "About 500 feet", "About 1,500 feet"],
    answer: 2,
    explanation: "The FAA study guide says guy wires can extend about 1,500 feet horizontally, so skeletal structures should be avoided horizontally by at least 2,000 feet.",
    source: sg("11"),
  },
  {
    id: "air-30",
    stem: "What does a dashed magenta line around an airport on a sectional chart show?",
    options: ["Class C airspace", "The surface area of Class E airspace", "A Class D airspace extension"],
    answer: 1,
    explanation: "A dashed magenta line marks Class E airspace that starts at the surface. Flight inside it needs prior ATC authorization under 107.41.",
    source: page("FAA Aeronautical Chart User's Guide", CHART_GUIDE),
  },
  {
    id: "air-31",
    stem: "On a sectional chart, an area is shaded with a faded magenta band (vignette). Where does Class E airspace begin inside it?",
    options: ["At the surface", "At 700 feet AGL", "At 1,200 feet AGL"],
    answer: 1,
    explanation: "The magenta vignette marks Class E with a 700-foot AGL floor. Below it is Class G.",
    source: page("FAA Aeronautical Chart User's Guide", CHART_GUIDE),
  },
  {
    id: "air-32",
    stem: "On a sectional chart, which boundary depicts Class D airspace?",
    options: ["A solid magenta line", "A dashed blue line", "A solid blue line"],
    answer: 1,
    explanation: "Class D is a dashed blue line. Class B uses solid blue boundaries and Class C solid magenta.",
    source: page("FAA Aeronautical Chart User's Guide", CHART_GUIDE),
  },
  {
    id: "air-33",
    stem: "A Class B sector on a sectional chart is labeled 70 over 30. What are its limits?",
    options: ["From 3,000 feet MSL to 7,000 feet MSL", "From 300 feet AGL to 700 feet AGL", "From 3,000 feet AGL to 7,000 feet AGL"],
    answer: 0,
    explanation: "Class B sector figures are in hundreds of feet MSL: the top number is the ceiling and the bottom number is the floor.",
    source: page("FAA Aeronautical Chart User's Guide", CHART_GUIDE),
  },
  {
    id: "air-34",
    stem: "A sectional chart shows an obstruction with 1249 above (349) in parentheses. What do the figures mean?",
    options: [
      "The top is 1,249 feet MSL and the structure is 349 feet tall above the ground",
      "The top is 1,249 feet AGL and the ground is 349 feet MSL",
      "It is 1,249 feet tall and has 349 feet of guy wire",
    ],
    answer: 0,
    explanation: "Obstruction labels show the top in feet MSL, with the height above ground level in parentheses below.",
    source: page("FAA Aeronautical Chart User's Guide", CHART_GUIDE),
  },
  {
    id: "air-35",
    stem: "Next to a towered airport ringed by a dashed blue line, a sectional chart shows the number 32 in a dashed box. What does it tell you?",
    options: ["The Class D ceiling is 3,200 feet MSL", "The Class D ceiling is 3,200 feet AGL", "The tower frequency ends in .32"],
    answer: 0,
    explanation: "The figure in a dashed box is the Class D ceiling in hundreds of feet MSL, so 32 means 3,200 feet MSL.",
    source: page("FAA Aeronautical Chart User's Guide", CHART_GUIDE),
    review: true,
  },
  {
    id: "air-36",
    stem: "Where are frequently used parachute jump sites published?",
    options: ["In the Chart Supplement, with frequently used sites also shown on sectional charts", "Only in NOTAMs", "Only on the jump operator's website"],
    answer: 0,
    explanation: "Parachute jump aircraft operations are published in the Chart Supplement, and sites used often are depicted on sectional charts.",
    source: sg("2"),
  },
  {
    id: "air-37",
    stem: "Who has authority to approve a Part 107 flight into Class C airspace?",
    options: ["The airport manager", "Air Traffic Control, through an FAA airspace authorization", "The local police"],
    answer: 1,
    explanation: "Operating in Class B, C, or D, or a Class E surface area, requires prior authorization from ATC, which pilots request through LAANC or FAADroneZone.",
    source: r107(41),
  },
  {
    id: "air-38",
    stem: "You will fly near an airport but outside controlled airspace. Which Part 107 rule still applies?",
    options: [
      "You may not interfere with operations and traffic patterns at the airport",
      "You must stay 5 miles away from the runway",
      "You must contact the airport before every flight",
    ],
    answer: 0,
    explanation: "No person may operate a small unmanned aircraft in a way that interferes with operations and traffic patterns at any airport, heliport, or seaplane base.",
    source: r107(43),
  },
]);

/* ------------------------------------------------------------------------------------------ */
/* III. Weather (11 to 16%)                                                                    */
/* ------------------------------------------------------------------------------------------ */

const WEATHER = inArea("weather", [
  {
    id: "wx-01",
    stem: "A METAR reports the wind as 22014G24KT. What does that mean?",
    options: [
      "Wind from 220 degrees true at 14 knots, gusting to 24 knots",
      "Wind toward 220 degrees magnetic at 14 knots, gusting to 24 knots",
      "Wind from 220 degrees true at 14 mph, with 24 mph gusts",
    ],
    answer: 0,
    explanation: "The first three digits are the true direction the wind blows from, the next two are the speed in knots, and G gives the peak gust.",
    source: sg("3a"),
  },
  {
    id: "wx-02",
    stem: "The METAR for the airport next to your site reads 2SM BR, and you see the same haze. Can you fly under Part 107?",
    options: [
      "Yes, because mist is not precipitation",
      "No, because flight visibility must be at least 3 statute miles",
      "Yes, if you stay below 200 feet AGL",
    ],
    answer: 1,
    explanation: "2SM BR means 2 statute miles of visibility in mist. Part 107 requires at least 3 statute miles of flight visibility from the control station.",
    source: sg("3a"),
  },
  {
    id: "wx-03",
    stem: "A METAR reports BKN006 OVC015. What is the ceiling, and how high could you fly while staying 500 feet below the clouds?",
    options: [
      "Ceiling 600 feet AGL, so no higher than 100 feet AGL",
      "Ceiling 1,500 feet AGL, so up to 400 feet AGL",
      "Ceiling 600 feet MSL, so no higher than 100 feet MSL",
    ],
    answer: 0,
    explanation: "The ceiling is the lowest broken or overcast layer, here broken at 600 feet AGL. Staying 500 feet below it leaves about 100 feet AGL.",
    source: sg("3b"),
  },
  {
    id: "wx-04",
    stem: "In a METAR, what does the group M04/M09 mean?",
    options: [
      "Temperature minus 4 °C, dew point minus 9 °C",
      "Visibility 4 miles, ceiling 900 feet",
      "Temperature 4 °F, dew point 9 °F",
    ],
    answer: 0,
    explanation: "Temperature and dew point are given in degrees Celsius. An M in front means minus.",
    source: sg("3a"),
  },
  {
    id: "wx-05",
    stem: "What does A3011 mean in a METAR?",
    options: ["Altimeter setting 30.11 inches of mercury", "Airport elevation 3,011 feet", "Automated report issued at 3011Z"],
    answer: 0,
    explanation: "The altimeter setting is a four-digit group in inches of mercury, always preceded by the letter A.",
    source: sg("3a"),
  },
  {
    id: "wx-06",
    stem: "A METAR is time-stamped 251456Z. When was it issued?",
    options: ["On the 25th day of the month at 1456 UTC", "At 2:51 p.m. local time on the 6th", "On the 14th day of the month at 0656 UTC"],
    answer: 0,
    explanation: "The first two digits are the day of the month and the last four are the time in Coordinated Universal Time (Zulu).",
    source: sg("3a"),
  },
  {
    id: "wx-07",
    stem: "What does SPECI at the start of a weather report indicate?",
    options: [
      "A special report issued between routine METARs because conditions changed significantly",
      "A specially forecast condition for the next 6 hours",
      "A report from a specialist human observer",
    ],
    answer: 0,
    explanation: "SPECI is a special report that can be issued any time to update the METAR for rapidly changing weather, aircraft mishaps, or other critical information.",
    source: sg("3a"),
  },
  {
    id: "wx-08",
    stem: "A METAR includes VCTS. Where is the thunderstorm?",
    options: ["Over the airport", "In the vicinity, about 5 to 10 miles from the airport", "More than 30 miles away"],
    answer: 1,
    explanation: "VC means in the vicinity, which in a METAR is 5 to 10 miles from the airport. TS means thunderstorm.",
    source: sg("3a"),
  },
  {
    id: "wx-09",
    stem: "Which METAR sky condition group is a ceiling?",
    options: ["SCT010", "FEW020", "BKN030"],
    answer: 2,
    explanation: "A ceiling is the lowest layer reported as broken (5/8 to 7/8 coverage) or overcast, or the vertical visibility into an obscuration. FEW and SCT layers are not ceilings.",
    source: sg("3b"),
  },
  {
    id: "wx-10",
    stem: "In a METAR, cloud heights such as OVC025 are reported how?",
    options: ["In hundreds of feet MSL", "In hundreds of feet AGL", "In thousands of feet AGL"],
    answer: 1,
    explanation: "Cloud bases are reported as a three-digit number in hundreds of feet above ground level, so OVC025 is overcast at 2,500 feet AGL.",
    source: sg("3a"),
  },
  {
    id: "wx-11",
    stem: "A METAR shows +TSRA. What weather is occurring?",
    options: ["A thunderstorm with heavy rain", "Light rain showers ending soon", "Thunderstorm with light rain"],
    answer: 0,
    explanation: "A plus sign means heavy intensity, a minus sign means light, and no sign means moderate. TS is thunderstorm and RA is rain.",
    source: sg("3a"),
  },
  {
    id: "wx-12",
    stem: "In a TAF, what does FM1600 mean?",
    options: [
      "From 1600 UTC, a rapid and significant change to the conditions that follow",
      "Fog and mist expected until 1600 UTC",
      "Conditions may fluctuate for less than an hour around 1600 UTC",
    ],
    answer: 0,
    explanation: "FM (from) is used when a rapid, significant change, usually within an hour, is expected at the stated time.",
    source: sg("3a"),
  },
  {
    id: "wx-13",
    stem: "A TAF includes TEMPO 1418/1421 2SM -SHRA. How should you read it?",
    options: [
      "Between 1800 and 2100 UTC on the 14th, temporary periods of 2 statute miles in light rain showers, each expected to last less than an hour",
      "From 1418 UTC, visibility will stay at 2 statute miles for 21 hours",
      "Rain will start at 1418 UTC and end at 1421 UTC",
    ],
    answer: 0,
    explanation: "TEMPO marks temporary fluctuations expected to last less than an hour. 1418/1421 means from the 14th at 1800 UTC to the 14th at 2100 UTC.",
    source: sg("3a"),
  },
  {
    id: "wx-14",
    stem: "In a TAF, what does P6SM mean?",
    options: ["Visibility greater than 6 statute miles", "Probability of 6 hours of showers", "Precipitation beginning in 6 hours"],
    answer: 0,
    explanation: "Forecast visibility greater than six miles is coded as P6SM.",
    source: sg("3a"),
  },
  {
    id: "wx-15",
    stem: "A terminal aerodrome forecast (TAF) covers what area around an airport?",
    options: ["A 5 statute mile radius", "A 25 statute mile radius", "The entire state"],
    answer: 0,
    explanation: "A TAF is established for the 5 statute mile radius around an airport. Scheduled TAFs are valid for 24 or 30 hours and issued four times a day.",
    source: sg("3a"),
  },
  {
    id: "wx-16",
    stem: "What does PROB30 in a TAF tell you?",
    options: [
      "There is a 30 percent probability of the listed thunderstorms or precipitation during that period",
      "Visibility will be 30 percent of normal",
      "The forecast is only 30 percent reliable",
    ],
    answer: 0,
    explanation: "PROB30 gives a 30 percent probability of the thunderstorms and precipitation listed after it during the stated time window.",
    source: sg("3a"),
  },
  {
    id: "wx-17",
    stem: "Which condition would cause a convective SIGMET to be issued?",
    options: [
      "Thunderstorms with surface winds greater than 50 knots or hail 3/4 inch or larger",
      "Visibility below 3 statute miles in haze",
      "Moderate turbulence above 10,000 feet",
    ],
    answer: 0,
    explanation:
      "Convective SIGMETs cover severe thunderstorms with surface winds over 50 knots, hail of 3/4 inch or more, or tornadoes, plus embedded or lines of thunderstorms and widespread heavy-precipitation storms.",
    source: sg("3a"),
  },
  {
    id: "wx-18",
    stem: "Which AIRMET covers turbulence, strong surface winds, and low-level wind shear?",
    options: ["AIRMET Sierra", "AIRMET Tango", "AIRMET Zulu"],
    answer: 1,
    explanation: "Sierra covers IFR conditions and mountain obscuration, Tango covers turbulence, strong surface winds, and low-level wind shear, and Zulu covers icing and freezing levels.",
    source: phak(13),
  },
  {
    id: "wx-19",
    stem: "Which set of conditions produces the highest density altitude?",
    options: [
      "Low elevation, high pressure, cold and dry air",
      "High elevation, low pressure, hot and humid air",
      "Sea level, standard pressure, cool and humid air",
    ],
    answer: 1,
    explanation: "High elevation, low pressure, high temperature, and high humidity all lower air density, which raises density altitude and reduces performance.",
    source: sg("3b"),
  },
  {
    id: "wx-20",
    stem: "How does humidity affect air density?",
    options: [
      "Moist air is less dense than dry air, so humidity raises density altitude",
      "Moist air is denser than dry air, so humidity lowers density altitude",
      "Humidity has no effect on density",
    ],
    answer: 0,
    explanation: "Water vapor is lighter than air, so moist air is lighter than dry air. As water content increases, density decreases and density altitude rises.",
    source: sg("3b"),
  },
  {
    id: "wx-21",
    stem: "What are standard sea level pressure and temperature in the International Standard Atmosphere?",
    options: ["29.92 inches of mercury and 15 °C (59 °F)", "30.00 inches of mercury and 20 °C (68 °F)", "29.92 inches of mercury and 0 °C (32 °F)"],
    answer: 0,
    explanation: "Standard sea level pressure is 29.92 inches of mercury (1,013.2 millibars) and standard temperature is 15 °C (59 °F).",
    source: sg("3b"),
  },
  {
    id: "wx-22",
    stem: "In the standard atmosphere, about how fast does temperature decrease with altitude?",
    options: ["About 2 °C per 1,000 feet", "About 5 °C per 1,000 feet", "About 1 °F per 1,000 feet"],
    answer: 0,
    explanation: "The average standard lapse rate is about 2 °C (3.5 °F) per 1,000 feet of altitude.",
    source: phak(12),
  },
  {
    id: "wx-23",
    stem: "Which is typical of a stable air mass?",
    options: [
      "Cumuliform clouds, showers, and rough air",
      "Stratiform clouds and fog, continuous precipitation, smooth air, and fair to poor visibility",
      "Towering cumulus and good visibility",
    ],
    answer: 1,
    explanation: "Stable air brings stratiform clouds and fog, continuous precipitation, smooth air, and fair to poor visibility in haze and smoke. Unstable air brings the opposite.",
    source: sg("3b"),
  },
  {
    id: "wx-24",
    stem: "On a summer afternoon, the air is warm and moist with growing cumulus clouds. What should you expect?",
    options: ["Smooth air and poor visibility", "Turbulence, showery precipitation, and possible thunderstorms", "Steady drizzle and fog"],
    answer: 1,
    explanation: "Warm, moist air is unstable. Unstable air brings cumuliform clouds, showery precipitation, turbulence, and convective activity, but generally good visibility.",
    source: sg("3b"),
  },
  {
    id: "wx-25",
    stem: "What is a temperature inversion?",
    options: [
      "A layer where temperature increases with altitude, often trapping haze, smoke, or fog below it",
      "A layer where temperature drops faster than normal with altitude",
      "A sudden reversal of wind direction at the surface",
    ],
    answer: 0,
    explanation:
      "In an inversion, air temperature rises with altitude. The layer acts as a lid that keeps weather and pollutants below it. Surface inversions often form on clear, cool nights.",
    source: sg("3b"),
  },
  {
    id: "wx-26",
    stem: "The morning METAR shows 12/11, with the temperature and dew point 1 °C apart. What is most likely?",
    options: ["Fog or low clouds", "Strong gusty winds", "Clear skies all day"],
    answer: 0,
    explanation: "When the temperature and dew point are close, the air is near saturation, and fog, low clouds, and precipitation are likely.",
    source: sg("3b"),
  },
  {
    id: "wx-27",
    stem: "Which kind of fog forms on clear nights with little or no wind as the ground cools, and usually burns off after sunrise?",
    options: ["Advection fog", "Radiation fog", "Upslope fog"],
    answer: 1,
    explanation: "Radiation fog forms on clear, calm nights in low-lying areas when the ground cools the air to its dew point. It lifts and burns off as the sun warms the air.",
    source: phak(12),
  },
  {
    id: "wx-28",
    stem: "At a coastal job, warm, moist air from the ocean moves over cooler land with a light breeze. What fog is likely?",
    options: ["Radiation fog", "Advection fog", "Ice fog"],
    answer: 1,
    explanation:
      "Advection fog forms when warm, moist air moves over a cold surface. Unlike radiation fog it needs wind, it is common in coastal areas, and it may not burn off with the morning sun.",
    source: phak(12),
  },
  {
    id: "wx-29",
    stem: "Frost has formed on your drone overnight. What should you do before flying?",
    options: [
      "Fly normally, since frost melts quickly in flight",
      "Remove all frost before flight, because it disrupts airflow, reduces lift, and adds drag",
      "Fly only if the frost is on the body, not the propellers",
    ],
    answer: 1,
    explanation: "Frost disrupts airflow over lifting surfaces, reducing lift and increasing drag. The study guide says a small UA must be thoroughly cleaned of frost before flight.",
    source: sg("3b"),
  },
  {
    id: "wx-30",
    stem: "What three conditions are needed for a thunderstorm to form?",
    options: [
      "Sufficient water vapor, an unstable lapse rate, and an initial lifting action",
      "Stable air, high pressure, and light winds",
      "Cold air, low humidity, and an inversion",
    ],
    answer: 0,
    explanation: "A thunderstorm needs sufficient water vapor, an unstable lapse rate, and an initial lifting action to start the storm process.",
    source: phak(12),
  },
  {
    id: "wx-31",
    stem: "What marks the start of the mature stage of a thunderstorm?",
    options: [
      "Precipitation beginning to fall from the cloud base",
      "The first cumulus cloud forming",
      "Downdrafts ending and the anvil spreading",
    ],
    answer: 0,
    explanation: "Precipitation falling from the cloud base signals that a downdraft has developed. All thunderstorm hazards reach their greatest intensity during the mature stage.",
    source: sg("3b"),
  },
  {
    id: "wx-32",
    stem: "Which stage of a thunderstorm is characterized mainly by downdrafts?",
    options: ["Cumulus stage", "Mature stage", "Dissipating stage"],
    answer: 2,
    explanation: "The cumulus stage is mainly updrafts, the mature stage has both, and the dissipating stage is characterized by downdrafts as the storm dies.",
    source: sg("3b"),
  },
  {
    id: "wx-33",
    stem: "A small UA flies through a microburst. In what order will it typically meet the winds?",
    options: [
      "Headwind, then downdraft, then tailwind",
      "Tailwind, then updraft, then headwind",
      "A steady crosswind throughout",
    ],
    answer: 0,
    explanation:
      "The study guide describes a performance-increasing headwind, then performance-decreasing downdrafts, then a rapidly increasing tailwind. A microburst usually lasts about 5 to 15 minutes.",
    source: sg("3b"),
  },
  {
    id: "wx-34",
    stem: "You are filming near a large building on a windy day. What should you expect on the downwind side of the building?",
    options: ["Smooth, steady wind", "Gusts that change rapidly in direction and speed", "Calm air with no effect on the aircraft"],
    answer: 1,
    explanation: "Buildings and terrain break up the flow of wind and create gusts that change rapidly in direction and speed. The larger the obstacle and the stronger the wind, the worse the turbulence.",
    source: sg("3b"),
  },
  {
    id: "wx-35",
    stem: "What do standing lenticular clouds near mountains indicate?",
    options: ["Very strong turbulence from mountain waves", "A stable, smooth layer ideal for flight", "Imminent fog"],
    answer: 0,
    explanation: "Standing lenticular clouds form on the crests of mountain waves. They show little movement but indicate strong winds and very strong turbulence.",
    source: sg("3b"),
  },
  {
    id: "wx-36",
    stem: "On a sunny afternoon at the beach, which way does the sea breeze usually blow?",
    options: ["From the land out to the water", "From the water onto the land", "Parallel to the shoreline only"],
    answer: 1,
    explanation: "Land heats faster than water during the day, so cooler, denser air flows in from the water as an onshore sea breeze. At night the pattern reverses into a land breeze.",
    source: phak(12),
  },
  {
    id: "wx-37",
    stem: "Barometric pressure at your local station is falling rapidly. What does that usually indicate?",
    options: ["Approaching fair weather", "Approaching bad weather and possibly severe storms", "Rising density and better performance"],
    answer: 1,
    explanation: "Rising pressure generally indicates approaching fair weather, while decreasing or rapidly falling pressure usually indicates approaching bad weather.",
    source: sg("3b"),
  },
  {
    id: "wx-38",
    stem: "What two conditions are necessary for structural icing in flight?",
    options: [
      "Visible moisture, and a temperature of 0 °C or colder where it strikes the aircraft",
      "High humidity and temperatures above 10 °C",
      "Strong winds and dry air below freezing",
    ],
    answer: 0,
    explanation: "Structural icing needs visible water, such as rain or cloud droplets, and a temperature at the point of impact of 0 °C or colder.",
    source: sg("3b"),
  },
  {
    id: "wx-39",
    stem: "Which source provides continuous, automated surface weather observations at many airports?",
    options: ["ASOS and AWOS", "TAFs", "Convective SIGMETs"],
    answer: 0,
    explanation: "The Automated Surface Observing System (ASOS) and Automated Weather Observing System (AWOS) gather continuous surface observations and feed METARs.",
    source: sg("3a"),
  },
  {
    id: "wx-40",
    stem: "Low-level wind shear is commonly associated with which of these?",
    options: ["Clear skies and calm wind", "Passing fronts, thunderstorms, and temperature inversions", "High pressure systems with light winds"],
    answer: 1,
    explanation: "Low-level wind shear is commonly associated with passing frontal systems, thunderstorms, temperature inversions, and strong upper-level winds.",
    source: sg("3b"),
  },
]);

/* ------------------------------------------------------------------------------------------ */
/* IV. Loading and performance (7 to 11%)                                                      */
/* ------------------------------------------------------------------------------------------ */

const LOADING = inArea("loading", [
  {
    id: "ld-01",
    stem: "If a fixed-wing small UA's center of gravity (CG) is forward of its center of pressure (CP), what tendency results?",
    options: ["A nose-down pitching tendency", "A nose-up pitching tendency", "A tendency to roll left"],
    answer: 0,
    explanation: "Weight acts at the CG and lift at the CP. With the CG forward of the CP, the aircraft tends to pitch nose down. With the CP forward of the CG, it pitches nose up.",
    source: sg("4"),
  },
  {
    id: "ld-02",
    stem: "What is the load factor on any aircraft in a coordinated, level turn at a 60 degree bank?",
    options: ["1.4 G", "2 G", "3 G"],
    answer: 1,
    explanation: "In a level, coordinated 60 degree banked turn the load factor is 2 G. It climbs steeply beyond about 45 to 50 degrees of bank.",
    source: sg("4"),
  },
  {
    id: "ld-03",
    stem: "A load factor of 3 means what?",
    options: [
      "The total load on the structure is three times the aircraft's weight",
      "The aircraft can carry three times its weight in payload",
      "The aircraft is banked 30 degrees",
    ],
    answer: 0,
    explanation: "Load factor is measured in Gs. A load factor of 3 means the total load on the aircraft's structure is three times its weight.",
    source: sg("4"),
  },
  {
    id: "ld-04",
    stem: "A fixed-wing small UA stalls at 30 knots in level flight. At a load factor of 4 G, about what speed would it stall?",
    options: ["30 knots", "60 knots", "120 knots"],
    answer: 1,
    explanation: "Stall speed increases in proportion to the square root of the load factor. The square root of 4 is 2, so the stall speed doubles to about 60 knots.",
    source: sg("4"),
  },
  {
    id: "ld-05",
    stem: "Why do load factors matter to a remote pilot?",
    options: [
      "Excessive load factors can overstress the structure and raise the stall speed",
      "They only affect aircraft heavier than 55 pounds",
      "They decrease battery temperature",
    ],
    answer: 0,
    explanation: "Load factors matter because a pilot can impose a dangerous overload on the structure, and a higher load factor increases the stalling speed.",
    source: sg("4"),
  },
  {
    id: "ld-06",
    stem: "Which is a typical effect of loading a small UA beyond its maximum weight?",
    options: ["Better stability in wind", "Reduced rate of climb, shorter range, and reduced maneuverability", "Lower stall speed"],
    answer: 1,
    explanation: "Excess weight reduces performance in almost every respect, including climb, range, cruising speed, and maneuverability, and raises stall speed.",
    source: sg("4"),
  },
  {
    id: "ld-07",
    stem: "Your drone is rated for a given maximum takeoff weight. On a hot day at a high-elevation site, what may you need to do?",
    options: ["Add weight to improve stability", "Reduce weight before flight", "Nothing, because the rated weight applies in all conditions"],
    answer: 1,
    explanation: "High elevations, high temperatures, and high humidity (high density altitude) reduce takeoff and climb performance and may require a reduction in weight before flight.",
    source: sg("4"),
  },
  {
    id: "ld-08",
    stem: "Where is a small UA's center of gravity located?",
    options: [
      "At a fixed point marked by the manufacturer",
      "It depends on how weight is distributed, so it moves when payload is shifted or released",
      "Always directly under the battery",
    ],
    answer: 1,
    explanation: "The CG is not a fixed point. Its location depends on the distribution of weight, so shifting or expending variable load items moves it.",
    source: sg("4"),
  },
  {
    id: "ld-09",
    stem: "After mounting a new camera, your CG is outside the manufacturer's limits. What should you do?",
    options: [
      "Fly carefully and avoid sharp turns",
      "Relocate or remove weight until the CG is within limits before flight",
      "Increase throttle on takeoff to compensate",
    ],
    answer: 1,
    explanation: "If the CG is not within the allowable limits after loading, weight must be relocated or shed before flight is attempted.",
    source: sg("4"),
  },
  {
    id: "ld-10",
    stem: "Your drone will release a small payload mid-flight. What should you consider before the flight?",
    options: [
      "How the weight change will shift the CG and change flight characteristics",
      "Nothing, because weight only matters at takeoff",
      "Only whether the payload is waterproof",
    ],
    answer: 0,
    explanation: "Weight changes in flight, such as a jettisoned load, change performance and can shift the CG. The remote pilot should determine how the CG will shift and the effects.",
    source: sg("4"),
  },
  {
    id: "ld-11",
    stem: "Before flight, what does Part 107 require about an object attached to or carried by the aircraft?",
    options: [
      "It must weigh under 1 pound",
      "It must be secure and must not adversely affect flight characteristics or controllability",
      "It must be approved by the drone's manufacturer",
    ],
    answer: 1,
    explanation: "Before flight the remote pilot in command must ensure any attached or carried object is secure and does not adversely affect the flight characteristics or controllability.",
    source: r107(49, "(e)"),
  },
  {
    id: "ld-12",
    stem: "In stabilized level flight, how does lift compare with weight?",
    options: ["Lift equals weight", "Lift is greater than weight", "Lift is less than weight"],
    answer: 0,
    explanation: "When lift equals weight the aircraft is in equilibrium. If lift becomes less than weight it descends, and if lift exceeds weight it climbs.",
    source: sg("4"),
  },
  {
    id: "ld-13",
    stem: "What is aircraft stability?",
    options: [
      "The aircraft's inherent ability to correct for disturbances and return to or continue its flight path",
      "How quickly the aircraft responds to stick inputs",
      "The maximum weight the aircraft can lift",
    ],
    answer: 0,
    explanation: "Stability is the inherent quality of an aircraft to correct for conditions that disturb its equilibrium. It is primarily a design characteristic.",
    source: sg("4"),
  },
  {
    id: "ld-14",
    stem: "What is controllability?",
    options: [
      "The capability of the aircraft to respond to the pilot's control inputs",
      "The aircraft's tendency to return to level flight on its own",
      "The range of the radio control link",
    ],
    answer: 0,
    explanation: "Controllability is the capability of an aircraft to respond to the pilot's control, especially in flight path and attitude, regardless of its stability.",
    source: sg("4"),
  },
  {
    id: "ld-15",
    stem: "The manufacturer of your small UA publishes no performance data. What does the FAA study guide suggest?",
    options: [
      "Look for performance data already determined and published by other users of the same model, and use it as a starting point",
      "Assume it performs like a manned aircraft",
      "Fly at maximum weight to find the limits",
    ],
    answer: 0,
    explanation: "Manufacturer performance data is not standardized. If it is unavailable, the study guide advises seeking data other users of the same model have published as a starting point.",
    source: sg("8"),
  },
  {
    id: "ld-16",
    stem: "How does climb performance change as altitude increases?",
    options: [
      "It improves because the air is thinner",
      "It diminishes, because power required increases while power available decreases",
      "It stays the same for electric aircraft",
    ],
    answer: 1,
    explanation: "An increase in altitude increases the power required and decreases the power available, so climb performance diminishes with altitude.",
    source: sg("3b"),
  },
  {
    id: "ld-17",
    stem: "What does Part 107 require you to confirm about power before each flight of a powered small UA?",
    options: [
      "That the batteries are less than one year old",
      "That there is enough available power to operate for the intended operational time",
      "That you have at least three spare batteries",
    ],
    answer: 1,
    explanation: "Before flight the remote pilot in command must ensure there is enough available power for the small UAS to operate for the intended operational time.",
    source: r107(49, "(d)"),
  },
  {
    id: "ld-18",
    stem: "Why does adding weight reduce an aircraft's climb performance?",
    options: [
      "More weight needs more lift, which increases drag and leaves less reserve thrust for climbing",
      "More weight moves the CG aft, which always improves climb",
      "Weight has no effect on climb",
    ],
    answer: 0,
    explanation: "Added weight requires more lift, which increases drag. Overcoming that drag takes thrust that would otherwise be available for climbing.",
    source: sg("3b"),
  },
  {
    id: "ld-19",
    stem: "What can happen if you operate a small UA above the manufacturer's maximum weight limit?",
    options: [
      "Its structural integrity can be compromised and performance reduced",
      "It will automatically limit its own speed with no other effect",
      "Nothing, as long as it can still take off",
    ],
    answer: 0,
    explanation: "Operating above the maximum weight limit compromises structural integrity and adversely affects performance. If weight exceeds the lift available, the aircraft may be incapable of flight.",
    source: sg("4"),
  },
  {
    id: "ld-20",
    stem: "Compared with a cold winter morning, how will your drone likely perform on a hot summer afternoon at the same site?",
    options: [
      "Better, because warm air is lighter",
      "Worse, because higher temperature lowers air density and raises density altitude",
      "The same, because temperature does not affect drones",
    ],
    answer: 1,
    explanation: "Air density varies inversely with temperature. Hotter air is less dense, density altitude is higher, and propellers produce less lift.",
    source: sg("8"),
  },
]);

/* ------------------------------------------------------------------------------------------ */
/* V. Operations (35 to 45%)                                                                   */
/* ------------------------------------------------------------------------------------------ */

const OPERATIONS = inArea("operations", [
  // Radio communications
  {
    id: "ops-01",
    stem: "What is a Common Traffic Advisory Frequency (CTAF)?",
    options: [
      "A frequency for airport advisory practices at airports without an operating control tower",
      "The emergency frequency monitored by all aircraft",
      "The frequency ATC uses to approve LAANC requests",
    ],
    answer: 0,
    explanation: "A CTAF is designated for pilots to self-announce and share traffic information at airports without an operating tower. It may be a UNICOM, MULTICOM, FSS, or tower frequency.",
    source: sg("7"),
  },
  {
    id: "ops-02",
    stem: "A non-towered airport has no UNICOM, flight service station, or other listed frequency. Which frequency do pilots use?",
    options: ["MULTICOM 122.9", "UNICOM 122.8", "Guard 121.5"],
    answer: 0,
    explanation: "The MULTICOM frequency 122.9 is used at non-towered airports without an FSS or UNICOM. Always check the Chart Supplement or sectional chart first.",
    source: sg("7"),
  },
  {
    id: "ops-03",
    stem: "Near a non-towered airport you hear: \"Lakeview traffic, Cessna Four Two Golf, left downwind runway 27, Lakeview traffic.\" Where is the aircraft?",
    options: [
      "In the traffic pattern, flying parallel to runway 27 in the opposite direction of landing",
      "On final approach to runway 27",
      "Departing runway 27 to the west",
    ],
    answer: 0,
    explanation:
      "The downwind leg runs parallel to the landing runway, opposite the landing direction. The airport name is said at the start and end so others can confirm which airport is meant.",
    source: sg("7"),
  },
  {
    id: "ops-04",
    stem: "About how far from a non-towered airport do manned aircraft usually make their first inbound radio call?",
    options: ["2 miles", "10 miles", "25 miles"],
    answer: 1,
    explanation: "Standard practice is to broadcast in the blind about 10 miles from the airport, giving position relative to the airport.",
    source: sg("7"),
  },
  {
    id: "ops-05",
    stem: "You carry a handheld aviation radio while flying near an airport. How should you use it?",
    options: [
      "Announce every takeoff and landing of your drone on the CTAF",
      "Monitor the frequency for awareness and do not transmit unless there is an emergency",
      "Ask manned aircraft to report your drone's position",
    ],
    answer: 1,
    explanation: "The study guide says a remote pilot is not expected to communicate with other aircraft and should refrain from transmitting on an active aviation frequency unless there is an emergency.",
    source: sg("7"),
  },
  {
    id: "ops-06",
    stem: "How would a pilot say the aircraft registration N47QL on the radio?",
    options: ["November Four Seven Quebec Lima", "November Forty-Seven Queen London", "Nancy Four Seven Quebec Lima"],
    answer: 0,
    explanation: "Registration numbers are spoken with the ICAO phonetic alphabet, one digit at a time: N is November, Q is Quebec, L is Lima.",
    source: sg("7"),
  },
  {
    id: "ops-07",
    stem: "A light single-engine Cessna registered N123AB would normally use what call sign?",
    options: ["Cessna One Two Three Alpha Bravo", "Citation One Two Three Alpha Bravo", "Light One Two Three"],
    answer: 0,
    explanation: "Light general aviation aircraft usually replace November with the manufacturer's name. Heavier aircraft often use the model name, and airlines use company names and flight numbers.",
    source: sg("7"),
  },
  {
    id: "ops-08",
    stem: "What is ATIS?",
    options: [
      "A continuous recorded broadcast of weather and airport information, updated with a new letter code",
      "An automated system that approves drone flights",
      "The tower's emergency frequency",
    ],
    answer: 0,
    explanation: "ATIS is a looped recording of local weather and non-control information, normally updated once an hour, with each update given a new phonetic letter code.",
    source: sg("11"),
  },
  {
    id: "ops-09",
    stem: "In aviation reports and communications, times such as 1430Z are given in which time standard?",
    options: ["Local standard time", "Coordinated Universal Time (UTC), also called Zulu", "Eastern time"],
    answer: 1,
    explanation: "Zulu time is the aviation term for UTC, which puts the whole world on one time standard.",
    source: sg("3a"),
  },
  // Airport operations
  {
    id: "ops-10",
    stem: "A runway is numbered 09 at one end. What is it numbered at the other end, and how are the numbers set?",
    options: [
      "27, from the magnetic direction rounded to the nearest 10 degrees",
      "18, from the order in which runways were built",
      "27, from the true direction rounded to the nearest 10 degrees",
    ],
    answer: 0,
    explanation: "Runway numbers refer to magnetic north. Runway 09 is aligned about 090 degrees magnetic, and the opposite end, about 270 degrees, is runway 27.",
    source: phak(14),
  },
  {
    id: "ops-11",
    stem: "Unless the airport shows otherwise, which way do turns in a standard traffic pattern go?",
    options: ["Left", "Right", "Either, at the pilot's choice"],
    answer: 0,
    explanation: "The standard traffic pattern uses left turns. Traffic pattern indicators at a segmented circle show when an airport uses right turns.",
    source: phak(14),
  },
  {
    id: "ops-12",
    stem: "What is the preferred way for a manned aircraft to enter the traffic pattern at a non-towered airport?",
    options: [
      "At pattern altitude, on a 45 degree angle to the downwind leg at midfield",
      "Straight in from 10 miles at any altitude",
      "Over the top of the runway at 500 feet",
    ],
    answer: 0,
    explanation: "Patterns are entered at pattern altitude. The preferred entry from the downwind side is a 45 degree course to the downwind leg, joining at midfield.",
    source: sg("11"),
  },
  {
    id: "ops-13",
    stem: "Which publication gives the most comprehensive information on a public-use airport, including its traffic pattern altitude?",
    options: ["The Chart Supplement", "The sectional chart legend", "The local newspaper"],
    answer: 0,
    explanation: "The Chart Supplement covers airports, heliports, and seaplane bases open to the public and is revised every 56 days. It lists traffic pattern altitudes.",
    source: sg("11"),
  },
  {
    id: "ops-14",
    stem: "At a segmented circle, a tetrahedron is installed. What does its small end point toward?",
    options: ["The direction of landing", "The wind's origin", "The nearest taxiway"],
    answer: 0,
    explanation: "The small end of the tetrahedron points in the direction of landing. A wind sock also shows wind direction and lets a pilot estimate speed and gusts.",
    source: phak(14),
  },
  {
    id: "ops-15",
    stem: "At night you see a rotating beacon flashing alternately white and green. What type of airport is it?",
    options: ["A civilian land airport", "A water airport", "A heliport"],
    answer: 0,
    explanation: "White and green is a civilian land airport, white and yellow a water airport, white, yellow, and green a heliport, and two quick white flashes between green flashes a military airport.",
    source: phak(14),
  },
  {
    id: "ops-16",
    stem: "What is the area before a displaced threshold on a runway available for?",
    options: [
      "Takeoffs in either direction and landing rollout from the opposite direction",
      "Nothing; it is permanently closed",
      "Parking aircraft",
    ],
    answer: 0,
    explanation: "Displacement reduces the length available for landing. The paved area behind a displaced threshold is available for takeoff in either direction and for landing from the opposite direction.",
    source: phak(14),
  },
  {
    id: "ops-17",
    stem: "What is the scale of a sectional chart?",
    options: ["1:500,000, about 8 statute miles per inch", "1:250,000, about 4 statute miles per inch", "1:1,000,000, about 16 statute miles per inch"],
    answer: 0,
    explanation: "Sectional charts use a 1:500,000 scale, where 1 inch is 6.86 nautical miles or about 8 statute miles.",
    source: sg("11"),
  },
  {
    id: "ops-18",
    stem: "A job location is given as 30°24'N, 87°13'W. Which number is the latitude?",
    options: ["30°24'N, measured north of the equator", "87°13'W, measured west of Greenwich", "Neither; both are longitude"],
    answer: 0,
    explanation: "Latitude lines run parallel to the equator and measure degrees north or south. Longitude is measured east or west from the Prime Meridian.",
    source: sg("11"),
  },
  {
    id: "ops-19",
    stem: "What do isogonic lines on aeronautical charts show?",
    options: ["Lines of equal magnetic variation", "Lines of equal elevation", "Boundaries of military training routes"],
    answer: 0,
    explanation: "Isogonic lines, shown as broken magenta lines, connect points of equal magnetic variation. The agonic line connects points with no variation.",
    source: sg("11"),
  },
  {
    id: "ops-20",
    stem: "At an airport without an operating control tower, are pilots required to use a radio?",
    options: [
      "No; two-way radio is not required, so a remote pilot must keep scanning for aircraft that may not announce",
      "Yes; every aircraft must announce on the CTAF",
      "Only aircraft heavier than 12,500 pounds",
    ],
    answer: 0,
    explanation: "Two-way radio communication is not required at non-towered airports. Some aircraft may not have radios or may not announce, so visual scanning is essential.",
    source: sg("11"),
  },
  // Emergency procedures and batteries
  {
    id: "ops-21",
    stem: "Which of these is a known cause of lithium battery fires?",
    options: ["Storing batteries at room temperature", "Short circuits, improper charging, or damage from a crash", "Flying in light wind"],
    answer: 1,
    explanation: "AC 107-2A lists short circuits, improper charging, extreme heat, crash damage, mishandling, and defects as causes of lithium battery fires.",
    source: ac("Appendix B, B.5"),
  },
  {
    id: "ops-22",
    stem: "During preflight you notice a battery's casing is swollen. What should you do?",
    options: [
      "Use it for one more short flight",
      "Treat it as a sign of possible impending failure and do not fly it until its integrity is checked",
      "Press it flat and fly normally",
    ],
    answer: 1,
    explanation: "AC 107-2A says a distorted or bulging battery casing may indicate impending failure, with risk of abrupt power loss, explosion, or fire.",
    source: ac("Appendix C"),
  },
  {
    id: "ops-23",
    stem: "Your drone's flight time has been shrinking over the past month with the same batteries. What does that suggest?",
    options: [
      "Normal behavior that needs no attention",
      "Diminishing battery capacity that may indicate impending failure; inspect the batteries",
      "The propellers are too efficient",
    ],
    answer: 1,
    explanation: "AC 107-2A lists diminishing flight time as a sign that a battery may be near the end of its service life or damaged and should be inspected.",
    source: ac("Appendix C"),
  },
  {
    id: "ops-24",
    stem: "You are flying to a job by airline with spare drone batteries. Where must spare lithium batteries go?",
    options: ["In checked baggage only", "In carry-on baggage only", "Either, if taped"],
    answer: 1,
    explanation: "The FAA's PackSafe guidance says spare, uninstalled lithium ion and lithium metal batteries must be carried in carry-on baggage only.",
    source: page("FAA PackSafe: Lithium Batteries", PACKSAFE),
  },
  {
    id: "ops-25",
    stem: "Most small UAS use which radio frequency bands for control and video links?",
    options: ["2.4 GHz and 5.8 GHz unlicensed bands", "VHF aviation band 118 to 137 MHz", "AM broadcast band"],
    answer: 0,
    explanation: "AC 107-2A says most small UAS use the unlicensed 2.4 GHz and 5.8 GHz bands, which are also used by Wi-Fi and can suffer interference in dense areas.",
    source: ac("Appendix B, B.6"),
  },
  {
    id: "ops-26",
    stem: "Why can a building between you and your drone cause a loss of control link?",
    options: [
      "The 2.4 GHz and 5.8 GHz links work by line of sight, so barriers block them",
      "Buildings create magnetic fields that reverse the controls",
      "It cannot; drone links pass through any obstacle",
    ],
    answer: 0,
    explanation: "Both bands are considered line of sight, and the control link will not work properly with barriers between the control station and the aircraft.",
    source: ac("Appendix B, B.6"),
  },
  {
    id: "ops-27",
    stem: "Mid-flight, a battery fire starts and the only safe landing area requires climbing above 400 feet AGL. What may the remote pilot do?",
    options: [
      "Nothing above 400 feet is ever allowed",
      "Deviate from the rule to the extent needed to handle the emergency, and report it if the FAA asks",
      "Only climb after getting LAANC approval",
    ],
    answer: 1,
    explanation: "The study guide uses this example: in an emergency the remote pilot may deviate from Part 107 as needed, such as climbing above 400 feet, and reports only if the FAA requests it.",
    source: sg("5"),
  },
  {
    id: "ops-28",
    stem: "The control link to your automated drone drops. What will typically happen, and what should you have done beforehand?",
    options: [
      "The drone falls immediately; nothing can be planned",
      "It follows its programmed lost-link behavior, such as return to home, so you should set that behavior and altitude to suit the site before flight",
      "It hovers until the battery is empty, so carry a net",
    ],
    answer: 1,
    explanation:
      "AC 107-2A says that after a lost link an automated aircraft would continue its programmed mission or return home. The ACS expects pilots to understand lost link and fly-aways, so plan the settings before flight.",
    source: ac("5.2.3"),
  },
  {
    id: "ops-29",
    stem: "What is a likely consequence of losing GPS signal during flight?",
    options: [
      "Position hold and return-to-home may not work, so the aircraft can drift with the wind",
      "The motors shut down immediately",
      "The aircraft automatically climbs to 400 feet",
    ],
    answer: 0,
    explanation:
      "Many small UAS rely on GPS for position hold and automated return. AC 107-2A has pilots confirm GPS acquisition before flight; without it, expect manual control and drift.",
    source: acs("UA.V.C.K4"),
    review: true,
  },
  {
    id: "ops-30",
    stem: "You briefly lose sight of your drone behind a tree. How long does Part 107 allow before you must regain visual line of sight?",
    options: [
      "Up to 30 seconds",
      "There is no set time; regain it as soon as practicable or follow your planned procedures",
      "Up to 2 minutes if the drone is on autopilot",
    ],
    answer: 1,
    explanation:
      "AC 107-2A says no specific time interval of lost VLOS is permitted. Regain it as soon as practicable, and if you cannot, follow predetermined procedures such as landing, hovering, or returning home.",
    source: ac("5.9"),
  },
  {
    id: "ops-31",
    stem: "On a night flight, can you rely on the anti-collision light and the telemetry on your screen to meet the visual line of sight rule?",
    options: [
      "Yes, the light is enough",
      "No; you must still be able to see the aircraft's location, attitude, altitude, and direction, and may need to shrink the operating area",
      "Yes, if the telemetry shows altitude",
    ],
    answer: 1,
    explanation: "AC 107-2A says a remote pilot cannot rely solely on anti-collision lighting or control station telemetry for VLOS compliance at night.",
    source: ac("5.9.3"),
  },
  // ADM, CRM, risk
  {
    id: "ops-32",
    stem: "A remote pilot thinks, \"Those airspace rules are for people who don't know what they're doing.\" Which hazardous attitude is this, and what is its antidote?",
    options: [
      "Anti-authority; \"Follow the rules. They are usually right.\"",
      "Macho; \"Taking chances is foolish.\"",
      "Impulsivity; \"Not so fast. Think first.\"",
    ],
    answer: 0,
    explanation: "Resenting rules and control is the anti-authority attitude. Its antidote is: follow the rules, they are usually right.",
    source: phak(2),
  },
  {
    id: "ops-33",
    stem: "A pilot rushes into the air without finishing the preflight because the light is perfect. Which antidote applies?",
    options: ["\"It could happen to me.\"", "\"Not so fast. Think first.\"", "\"I'm not helpless. I can make a difference.\""],
    answer: 1,
    explanation: "Feeling the need to do something immediately is the impulsivity attitude. Its antidote is: not so fast, think first.",
    source: phak(2),
  },
  {
    id: "ops-34",
    stem: "\"Fly-aways happen to other pilots, not me.\" Which hazardous attitude is this?",
    options: ["Invulnerability", "Resignation", "Anti-authority"],
    answer: 0,
    explanation: "Believing accidents happen to others is invulnerability. Its antidote is: it could happen to me.",
    source: phak(2),
  },
  {
    id: "ops-35",
    stem: "To impress a client, a pilot flies low between trees in gusty wind. Which hazardous attitude is at work?",
    options: ["Macho", "Resignation", "Impulsivity"],
    answer: 0,
    explanation: "Taking risks to prove yourself or impress others is the macho attitude. Its antidote is: taking chances is foolish.",
    source: phak(2),
  },
  {
    id: "ops-36",
    stem: "The antidote \"I'm not helpless. I can make a difference\" counters which hazardous attitude?",
    options: ["Resignation", "Invulnerability", "Anti-authority"],
    answer: 0,
    explanation: "Resignation is the feeling that nothing you do will matter. The antidote reminds you that you can make a difference.",
    source: phak(2),
  },
  {
    id: "ops-37",
    stem: "What does the IMSAFE checklist stand for?",
    options: [
      "Illness, Medication, Stress, Alcohol, Fatigue, Emotion",
      "Inspection, Maintenance, Satellites, Airspace, Fuel, Equipment",
      "Instruments, Mission, Speed, Altitude, Frequency, Elevation",
    ],
    answer: 0,
    explanation: "IMSAFE is a personal fitness self-check before every flight: Illness, Medication, Stress, Alcohol, Fatigue, and Emotion.",
    source: sg("10"),
  },
  {
    id: "ops-38",
    stem: "What are the four risk categories in the PAVE checklist?",
    options: [
      "Pilot-in-command, Aircraft, enVironment, External pressures",
      "Plan, Act, Verify, Evaluate",
      "Power, Altitude, Visibility, Elevation",
    ],
    answer: 0,
    explanation: "PAVE divides flight risks into the pilot-in-command, aircraft, environment, and external pressures.",
    source: sg("10"),
  },
  {
    id: "ops-39",
    stem: "According to the FAA study guide, which risk category can lead a pilot to ignore all the others?",
    options: ["Aircraft", "External pressures", "Environment"],
    answer: 1,
    explanation: "Managing external pressures is called the single most important key to risk management, because it is the one factor that can cause a pilot to ignore all the other risks.",
    source: sg("10"),
  },
  {
    id: "ops-40",
    stem: "In the TEAM choice list used to perform risk management, what does each letter stand for?",
    options: ["Transfer, Eliminate, Accept, Mitigate", "Think, Evaluate, Act, Monitor", "Team, Equipment, Airspace, Mission"],
    answer: 0,
    explanation: "Pilots perceive hazards with PAVE, process them with CARE, and perform risk management with TEAM: Transfer, Eliminate, Accept, or Mitigate.",
    source: sg("10"),
  },
  {
    id: "ops-41",
    stem: "What are the steps of the DECIDE model?",
    options: [
      "Detect, Estimate, Choose, Identify, Do, Evaluate",
      "Decide, Execute, Check, Inspect, Debrief, End",
      "Detect, Evaluate, Communicate, Inform, Delegate, Exit",
    ],
    answer: 0,
    explanation: "DECIDE: detect the change, estimate the need to react, choose a desirable outcome, identify solutions, do the necessary actions, and evaluate the effect.",
    source: phak(2),
  },
  {
    id: "ops-42",
    stem: "What are the three steps of the 3P model for aeronautical decision-making?",
    options: ["Perceive, Process, Perform", "Plan, Prepare, Proceed", "Pilot, Plane, Payload"],
    answer: 0,
    explanation: "The 3P model has you perceive the circumstances, process their impact on safety, and perform the best course of action, continuously through the flight.",
    source: sg("10"),
  },
  {
    id: "ops-43",
    stem: "What is crew resource management (CRM) for a small UAS crew?",
    options: [
      "Effective use of all available resources, including crew members such as visual observers, to make good decisions",
      "A schedule for crew rest periods",
      "A record of who paid for the equipment",
    ],
    answer: 0,
    explanation: "CRM focuses on using all available resources, human, hardware, and information, to improve crew cooperation and decision-making.",
    source: sg("10"),
  },
  {
    id: "ops-44",
    stem: "Task saturation sets in during a complex shoot. What does the FAA study guide recommend?",
    options: ["Speed up to finish faster", "Stop, think, slow down, and prioritize", "Hand the controls to the client"],
    answer: 1,
    explanation: "When a work overload situation exists, the pilot needs to stop, think, slow down, and prioritize, and look for ways to reduce workload.",
    source: sg("10"),
  },
  {
    id: "ops-45",
    stem: "Which situation most threatens a remote pilot's situational awareness?",
    options: [
      "Fixating on one perceived important item because of fatigue, stress, or workload",
      "Checking the airspace before flight",
      "Briefing the visual observer",
    ],
    answer: 0,
    explanation: "Fatigue, stress, and work overload can cause a pilot to fixate on a single item and lose overall situational awareness. Distractions contribute to many accidents.",
    source: sg("10"),
  },
  {
    id: "ops-46",
    stem: "Which is one of the four fundamental principles of risk management?",
    options: ["Accept no unnecessary risk", "Accept all risk the client approves", "Avoid all risk by never flying"],
    answer: 0,
    explanation: "The principles are: accept no unnecessary risk, make risk decisions at the appropriate level, accept risk when benefits outweigh dangers, and integrate risk management into planning at all levels.",
    source: sg("10"),
  },
  {
    id: "ops-47",
    stem: "In aeronautical decision-making, what is the difference between a hazard and a risk?",
    options: [
      "A hazard is a condition or event; risk is the pilot's assessment of that hazard's potential impact",
      "They mean the same thing",
      "A risk is a physical object; a hazard is a feeling",
    ],
    answer: 0,
    explanation: "A hazard is a real or perceived condition, event, or circumstance. Risk is the assessment of the single or cumulative hazards facing a pilot.",
    source: sg("10"),
  },
  // Physiology
  {
    id: "ops-48",
    stem: "Under stress, you start breathing fast and feel lightheaded with tingling fingers. What is likely happening, and what helps?",
    options: [
      "Hyperventilation; slow your breathing, talk aloud, or breathe into a paper bag",
      "Dehydration; drink a caffeinated drink",
      "Hypoxia; climb to a higher elevation",
    ],
    answer: 0,
    explanation: "Hyperventilation is an abnormal loss of carbon dioxide from fast, deep breathing. Slowing the breathing rate, breathing into a paper bag, or talking aloud helps.",
    source: sg("9"),
  },
  {
    id: "ops-49",
    stem: "What is usually the first noticeable effect of dehydration?",
    options: ["Fatigue", "Blurred color vision", "Ear pain"],
    answer: 0,
    explanation: "The first noticeable effect of dehydration is fatigue. Thirst arrives late, so drink water regularly in hot conditions instead of waiting to feel thirsty.",
    source: sg("9"),
  },
  {
    id: "ops-50",
    stem: "You start a new over-the-counter allergy medicine. How long does the FAA study guide suggest you wait after the first dose before flying?",
    options: ["At least 4 hours", "At least 24 hours", "At least 48 hours"],
    answer: 2,
    explanation: "For any new medication, the study guide suggests waiting at least 48 hours after the first dose to make sure there are no side effects that would make flying unsafe.",
    source: sg("9"),
  },
  {
    id: "ops-51",
    stem: "You feel fine but have a hangover the morning after a party. What does the FAA study guide say?",
    options: [
      "A hangover does not affect performance once you feel fine",
      "While experiencing a hangover you are still under the influence of alcohol",
      "Coffee removes any remaining alcohol effects",
    ],
    answer: 1,
    explanation: "During a hangover, motor and mental impairment remain. Considerable alcohol can stay in the body for over 16 hours, so be more conservative than the 8-hour rule.",
    source: sg("9"),
  },
  {
    id: "ops-52",
    stem: "How does acute fatigue differ from chronic fatigue?",
    options: [
      "Acute fatigue is short term and usually relieved by rest and sleep; chronic fatigue extends over a long time and usually needs a physician",
      "Acute fatigue is permanent; chronic fatigue goes away after a nap",
      "There is no difference",
    ],
    answer: 0,
    explanation: "Acute fatigue is short term and is usually cured by rest and 8 hours of sound sleep. Chronic fatigue is not relieved by rest and usually requires treatment by a physician.",
    source: sg("9"),
  },
  {
    id: "ops-53",
    stem: "What is the recommended technique for scanning the sky for other aircraft?",
    options: [
      "Short, regularly spaced eye movements, each covering about 30 degrees, with no stop longer than 2 to 3 seconds",
      "A slow, continuous sweep without stopping",
      "Staring at one point and waiting for movement",
    ],
    answer: 0,
    explanation: "Scan in segments of about 30 degrees, pause no longer than 2 to 3 seconds at each stop, and overlap the previous field of view by 10 degrees.",
    source: sg("9"),
  },
  {
    id: "ops-54",
    stem: "Before a night flight, about how long do your eyes need to fully adapt to darkness?",
    options: ["About 5 minutes", "About 30 minutes", "About 2 hours"],
    answer: 1,
    explanation: "The rods can take about 30 minutes to fully adapt to darkness, and a bright light can undo that adaptation.",
    source: phak(17),
  },
  {
    id: "ops-55",
    stem: "At night, what is the best way to keep a dim object in view?",
    options: [
      "Look directly at it without blinking",
      "Use off-center viewing, about 10 degrees away from the object",
      "Close one eye",
    ],
    answer: 1,
    explanation: "The center of the eye has almost no rods, creating a night blind spot. Looking about 10 degrees above, below, or to the side lets peripheral vision keep the object in view.",
    source: phak(17),
  },
  {
    id: "ops-56",
    stem: "At night, you stare at your drone's light against a dark sky and it seems to drift even though it is hovering. What is this illusion?",
    options: ["Autokinesis", "False horizon", "Elevator illusion"],
    answer: 0,
    explanation: "Autokinesis is when a stationary light appears to move after you stare at it for a long time. Keep your eyes moving to prevent it.",
    source: phak(17),
  },
  {
    id: "ops-57",
    stem: "What does the FAA study guide recommend to prevent heatstroke on a long summer shoot?",
    options: [
      "Drink water at frequent intervals, whether thirsty or not",
      "Drink only when you feel thirsty",
      "Drink caffeinated drinks to stay alert",
    ],
    answer: 0,
    explanation: "Carry an ample supply of water and use it at frequent intervals whether thirsty or not. Caffeine and alcohol are diuretics that increase water loss.",
    source: sg("9"),
  },
  // Maintenance and preflight
  {
    id: "ops-58",
    stem: "Your drone's manufacturer provides no scheduled maintenance instructions. What does AC 107-2A suggest?",
    options: [
      "No maintenance is required",
      "Establish your own scheduled maintenance protocol and document repairs and replacements",
      "Have an FAA inspector perform an annual inspection",
    ],
    answer: 1,
    explanation: "Without manufacturer instructions, the operator should establish a scheduled maintenance protocol, documenting repairs, modifications, and replacements to build a reliable schedule over time.",
    source: ac("7.2.1"),
  },
  {
    id: "ops-59",
    stem: "Which reference does AC 107-2A mention as a possible guide for building a preflight inspection program when no manufacturer checklist exists?",
    options: ["14 CFR part 43, appendix D", "The Chart Supplement", "AIRMET Sierra"],
    answer: 0,
    explanation: "AC 107-2A notes that part 43 appendix D gives a systematic approach to inspection, though it does not cover UAS-specific items like datalinks.",
    source: ac("7.3.3"),
  },
  {
    id: "ops-60",
    stem: "During a test hover, your control inputs seem delayed. What should you do?",
    options: [
      "Continue the job but stay closer",
      "Discontinue flight until the control link is inspected and tested",
      "Switch to sport mode to make the controls faster",
    ],
    answer: 1,
    explanation: "AC 107-2A says delayed or unsynchronized control inputs call for stopping flight until the control link is inspected and tested, to avoid loss of control or a fly-away.",
    source: ac("Appendix C"),
  },
  {
    id: "ops-61",
    stem: "Why does AC 107-2A recommend keeping maintenance records for a small UAS?",
    options: [
      "Records help establish a reliable maintenance schedule and track the aircraft's condition over time",
      "Records are needed to get LAANC approval",
      "Records replace the preflight inspection",
    ],
    answer: 0,
    explanation: "Documenting repairs, modifications, and replacements lets the operator establish a reliable maintenance schedule for the aircraft and its components over time.",
    source: ac("7.2"),
  },
  {
    id: "ops-62",
    stem: "Before a night operation, which item belongs in your preflight inspection?",
    options: [
      "Confirming the anti-collision lights work and are visible",
      "Removing the propeller guards",
      "Turning off Remote ID to save battery",
    ],
    answer: 0,
    explanation:
      "The ACS includes preflight inspection for night operations. Part 107 requires working anti-collision lighting visible for 3 statute miles at night, so check it before flight.",
    source: acs("UA.V.F.K6"),
  },
  {
    id: "ops-63",
    stem: "If you cannot repair a damaged component back to a safe condition, what does AC 107-2A say to do?",
    options: [
      "Fly it gently until a replacement arrives",
      "Replace the component or aircraft with one that is in a condition for safe operation",
      "Report it to the FAA within 10 days",
    ],
    answer: 1,
    explanation: "If a component cannot be repaired to its safe operational specification, replace it with one in a condition for safe operation before flight.",
    source: ac("7.2.3"),
  },
  {
    id: "ops-64",
    stem: "As part of your preflight assessment, which item does Part 107 require you to consider?",
    options: [
      "Local weather, local airspace and flight restrictions, people and property on the surface, and other ground hazards",
      "Only the battery level",
      "Only the client's shot list",
    ],
    answer: 0,
    explanation: "107.49(a) requires assessing the operating environment, including local weather, airspace and flight restrictions, the location of persons and property, and other ground hazards.",
    source: r107(49, "(a)"),
  },
  {
    id: "ops-65",
    stem: "Before takeoff, Part 107 requires you to confirm which of these about the control link?",
    options: [
      "That all control links between the ground control station and the aircraft are working properly",
      "That the link has a range of at least 5 miles",
      "That the link uses 5.8 GHz only",
    ],
    answer: 0,
    explanation: "107.49(c) requires the remote pilot in command to ensure all control links between the ground control station and the aircraft are working properly.",
    source: r107(49, "(c)"),
  },
  {
    id: "ops-66",
    stem: "A bird is circling near your drone during a shoot. What is the safest response?",
    options: [
      "Climb toward it to scare it off",
      "Give it room by moving away or landing, since birds can strike or attack small aircraft",
      "Hover in place and wait",
    ],
    answer: 1,
    explanation: "The ACS includes avoiding bird and wildlife hazards. Moving away or landing reduces the chance of a strike that could damage the aircraft or harm the animal.",
    source: acs("UA.V.B.K7"),
    review: true,
  },
  {
    id: "ops-67",
    stem: "Which statement about the remote pilot certificate during operations is correct?",
    options: [
      "It must be in your physical possession and readily accessible when exercising its privileges",
      "A photo of it at home is enough",
      "Only the business owner needs to carry it",
    ],
    answer: 0,
    explanation: "The remote pilot must have the certificate and identification in their physical possession and readily accessible when exercising the certificate's privileges.",
    source: r107(7, "(a)(1)"),
  },
]);

/** The full bank. Order here is not the order shown to the visitor. */
export const PART_107_QUESTIONS: readonly Part107Question[] = [...REGULATIONS, ...AIRSPACE, ...WEATHER, ...LOADING, ...OPERATIONS];

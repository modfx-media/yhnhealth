import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Batch 4 draft, Dec 23, 2026. Drafted with Strata qwen4-35b-a3b-ad-uncensored-q5_k_m, then trimmed and fact-checked. Not for publication before Jan 4, 2027. */
const maryland: HoStatePage = {
  slug: "maryland",
  name: "Maryland",
  abbreviation: "MD",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Maryland | YHN",
  metaDescription:
    "Maryland residents can start a Health Optimization Program by video with Dr. Lillee Chianese, on Eastern time. There is no YHN clinic in Baltimore or the D.C. suburbs.",
  h1: "Health Optimization Programs by Telehealth in Maryland",
  primaryKeyword: "health optimization telehealth in Maryland",
  blocks: [
    {
      type: "p",
      text: "Maryland wraps around the Chesapeake Bay and borders Washington, D.C. Many residents live in the D.C. suburbs — Bethesda, Silver Spring, Rockville — while Baltimore is the largest city and the Eastern Shore sits across the bay from the rest of the state. Whatever part of Maryland you call home, you share a clock with Your Health Now's two clinics in Merchantville, New Jersey, and Chalfont, Pennsylvania: both are on Eastern time, so no time conversion is needed when booking an appointment.",
    },
    {
      type: "p",
      text: "YHN offers Health Optimization Programs led by secure video to residents of every U.S. state, including Maryland. A complimentary 30-minute consult checks whether the program is a good fit; if you choose to move forward, the program begins with a 90-minute telehealth visit for intake, goal setting, and selecting a 6- or 12-month pathway. Programs cover energy, hormones, weight and metabolism, longevity, heart health, brain health, and related goals.",
    },
    {
      type: "p",
      text: "One distinction matters for Maryland readers who may have seen functional medicine content aimed at D.C. Personalized Clinical Care — the functional medicine telehealth service led by Dr. Chris Chianese — is offered to residents of eight states and Washington, D.C., but Maryland is not on that list. The [D.C. functional medicine page](/functional-medicine/washington-dc) applies to District of Columbia residents, not to Marylanders who happen to live next door. Health Optimization Programs, however, are open from any state.",
    },
    {
      type: "h2",
      text: "Maryland, the Chesapeake Bay, and the D.C. suburbs",
    },
    {
      type: "p",
      text: "Maryland's geography shapes where people live and work. Bethesda, Silver Spring, and Rockville sit just northwest of the District; Baltimore anchors the central part of the state along the inner harbor; Annapolis serves as the state capital on the Severn River; and towns like Frederick and Columbia round out the more populated areas. The Eastern Shore — counties east of the Chesapeake Bay — has a different pace and a smaller population density than the western half.",
    },
    {
      type: "p",
      text: "None of these cities has a YHN office. There is no clinic in Baltimore, Bethesda, Silver Spring, Rockville, Annapolis, Frederick, Columbia, or anywhere else in Maryland. In-person physical exams and chiropractic adjustments take place only at the two practice locations: 5 W Chestnut Ave, Merchantville, NJ 08109 and 350 N Main St #201, Chalfont, PA 18914. Both are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. You can see both addresses on the [locations page](/locations).",
    },
    {
      type: "h2",
      text: "Health Optimization in Maryland, and why the D.C. functional medicine page is different",
    },
    {
      type: "p",
      text: "Because Maryland borders Washington, D.C., some residents may encounter the [functional medicine service for D.C. residents](/functional-medicine/washington-dc) and wonder whether it extends across the border. It does not. Personalized Clinical Care is available to residents of New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. Maryland is not among them. The D.C. page describes a service for District residents.",
    },
    {
      type: "p",
      text: "Health Optimization Programs work differently. They are structured 6- or 12-month pathways offered by secure video to residents of every state, led by Dr. Lillee Chianese, DC, ART, CPSC, NRCME. A Maryland resident in Silver Spring or Annapolis can enroll in the same program as someone in California or Ohio. You can review the available programs — Healthy Weight & Metabolism, Longevity & Healthy Aging, Heart Health Optimization, Energy Restoration, Hormone Balance & Vitality, and Brain Health & Cognitive Performance — on the [programs overview page](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "A program does not replace your own primary care doctor. Urgent symptoms go to a local physician or the ER. In a mental health crisis, call or text 988. Educational information on the site is not a diagnosis or a substitute for an in-person exam.",
    },
    {
      type: "h2",
      text: "What Maryland residents can book, and what stays in New Jersey and Pennsylvania",
    },
    {
      type: "p",
      text: "Maryland residents can book the complimentary 30-minute consult through Jane App or by calling (609) 651-7436. If the fit is right, a 90-minute telehealth visit follows: intake, goal setting, and choosing between a 6- or 12-month pathway. All of that happens by secure video from wherever you are in Maryland.",
    },
    {
      type: "p",
      text: "What stays in New Jersey and Pennsylvania is the in-person component. Physical exams and chiropractic adjustments happen only at the Merchantville and Chalfont clinics. If a Maryland resident ever travels to the Philadelphia or South Jersey area and wants an in-person visit, that can be arranged during the program, but it requires travel. For most Maryland residents, the telehealth-based Health Optimization Program is the primary mode of care.",
    },
    {
      type: "h2",
      text: "Maryland health figures from CDC and Census",
    },
    {
      type: "p",
      text: "According to CDC BRFSS 2024 data, 12.4% of Maryland adults said a doctor had told them they have diabetes, slightly above the median for states and D.C. of 12.0%. The same survey found that 18.9% of Maryland adults said they had ever been told they have a form of depression, compared with a national-state median of 22.0%. Current smoking in Maryland stands at 7.8%, well below the 11.6% median.",
    },
    {
      type: "p",
      text: "Coverage and activity paint a mixed picture as well. CDC BRFSS 2024 reports that 7.4% of Maryland adults had no health insurance, nearly identical to the 7.5% median, and 19.5% reported no physical activity in the past month, against a median of 21.8%. The U.S. Census Bureau's ACS 2024 1-year estimate puts Maryland's population age 65 or older at 17.6%, slightly younger than the overall U.S. figure of 18.0%. These numbers describe Maryland residents in general, not YHN patients.",
    },
    {
      type: "h2",
      text: "Booking on Eastern time",
    },
    {
      type: "p",
      text: "Maryland is on Eastern time, the same clock as both clinics and the booking calendar. When you open Jane App to schedule a consult, the available slots are already in your local time. No mental math, no confusion about whether 2:00 p.m. means 1:00 or 3:00 somewhere else. The clinics' hours — Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern — line up directly with the Maryland workday.",
    },
    {
      type: "p",
      text: "This matters most when you are trying to fit a telehealth visit around a job or family schedule. A morning appointment in Merchantville is the same time as one in Bethesda. If evenings work better, the calendar extends into the early hours after 5:00 p.m., giving flexibility for anyone who cannot step away during standard business hours.",
    },
    {
      type: "h2",
      text: "Who leads the visits",
    },
    {
      type: "p",
      text: "Dr. Lillee Chianese, DC, ART, CPSC, NRCME, leads every Health Optimization visit. She is not an MD. She is a Doctor of Chiropractic (Sherman College, summa cum laude), Webster Technique Certified, an Elite Provider in Active Release Technique (ART), an instructor for the Certification in Patient-Specific Chiropractic (CPSC), and a Nationally Registered Certified Medical Examiner (NRCME). Her role in the program is to guide goal setting, review health data, and coordinate the structured pathway over 6 or 12 months. You can read more about her background on the [meet the doctor page](/meet-the-doctor).",
    },
    {
      type: "p",
      text: "Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, leads Personalized Clinical Care for more complex or ongoing illness, but that service is limited to residents of eight states and D.C. Maryland is not one of them. If a Maryland resident's goals fall within the scope of a Health Optimization Program — energy, hormones, weight and metabolism, longevity, heart health, brain health — Dr. Lillee leads that care by telehealth from the first consult through the full program.",
    },
    {
      type: "h2",
      text: "Questions worth bringing to a Maryland consult",
    },
    {
      type: "p",
      text: "The complimentary 30-minute consult is a fit check, not a diagnosis. It is a chance to describe what you want from a health program and hear whether the structure makes sense for your situation. Useful questions might include: What does the 90-minute intake visit involve? How are goals tracked over 6 or 12 months? What happens if priorities shift partway through a program?",
    },
    {
      type: "p",
      text: "Maryland residents may also want to ask how the program interacts with their existing primary care. Since a YHN program does not replace your own doctor, understanding how the two work alongside each other is worth discussing early. If you are unsure which program fits — Energy Restoration versus Heart Health Optimization, for example — that conversation is exactly what the initial consult is designed to support.",
    },
  ],
  faqs: [
    {
      q: "Is there a Your Health Now clinic in Maryland?",
      a: "No. YHN has two physical clinics: one in Merchantville, New Jersey, and one in Chalfont, Pennsylvania. There is no office in Baltimore, Bethesda, Silver Spring, Rockville, Annapolis, Frederick, Columbia, or anywhere else in Maryland. In-person exams and adjustments are available only at those two locations.",
    },
    {
      q: "A Maryland resident sees a functional medicine page for Washington, D.C. Does that apply here?",
      a: "Not automatically. The [D.C. functional medicine service](/functional-medicine/washington-dc) is for District of Columbia residents. Personalized Clinical Care is offered to residents of eight states and D.C., and Maryland is not among them. Health Optimization Programs, led by Dr. Lillee Chianese, are available in every state including Maryland.",
    },
    {
      q: "What is the first step if I live in Maryland?",
      a: "Book a complimentary 30-minute consult through Jane App or by calling (609) 651-7436. That call is a fit check — a conversation about your goals and whether the program structure suits them. If you continue, the program starts with a 90-minute telehealth visit for intake and goal setting.",
    },
    {
      q: "Do I need to convert time zones when booking?",
      a: "No. Maryland is on Eastern time, the same as both clinics and the booking calendar. Every appointment slot you see in Jane App is already in your local time.",
    },
    {
      q: "Can a Maryland resident ever get an in-person visit?",
      a: "Yes, if you travel to the Merchantville or Chalfont area. In-person physical exams and chiropractic adjustments happen only at those two clinics, which are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. It requires travel, but it can be arranged during a program.",
    },
    {
      q: "Does a Health Optimization Program replace my primary care doctor?",
      a: "No. The program works alongside your existing primary care, not instead of it. Urgent symptoms should go to a local physician or the ER. In a mental health crisis, call or text 988.",
    },
    {
      q: "Which programs can Maryland residents enroll in?",
      a: "All six Health Optimization Programs are open: Healthy Weight & Metabolism, Longevity & Healthy Aging, Heart Health Optimization, Energy Restoration, Hormone Balance & Vitality, and Brain Health & Cognitive Performance. You choose a 6- or 12-month pathway based on your goals during the intake visit.",
    },
  ],
  sources: [
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Maryland 17.6%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Maryland, 2024 crude prevalence: ever told they have diabetes 12.4% (median 12.0%); ever told they have a form of depression 18.9% (median 22.0%); current smokers 7.8% (median 11.6%); no health insurance 7.4% (median 7.5%); no leisure-time physical activity 19.5% (median 21.8%).`,
    },
  ],
};

export default maryland;

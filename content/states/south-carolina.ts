import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Batch 4 draft, Dec 23, 2026. Drafted with Strata qwen4-35b-a3b-ad-uncensored-q5_k_m, then trimmed and fact-checked. Not for publication before Jan 4, 2027. */
const southCarolina: HoStatePage = {
  slug: "south-carolina",
  name: "South Carolina",
  abbreviation: "SC",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in South Carolina | YHN",
  metaDescription:
    "South Carolina residents can start a Health Optimization Program by video with Dr. Lillee Chianese, on Eastern time. There is no YHN clinic in Charleston, Columbia, or Greenville.",
  h1: "Health Optimization Programs by Telehealth in South Carolina",
  primaryKeyword: "health optimization telehealth in South Carolina",
  blocks: [
    {
      type: "p",
      text: "South Carolina stretches from the Appalachian foothills in the Upstate down to barrier islands along the Lowcountry coast. The Upstate centers on Greenville and Spartanburg. The Midlands, around Columbia, sits near the geographic middle of the state. The Lowcountry takes in Charleston, Hilton Head Island, and Myrtle Beach along the Atlantic. Despite that range of landscapes, every corner of South Carolina runs on Eastern time — the same clock as both Your Health Now clinics and the online booking calendar.",
    },
    {
      type: "p",
      text: "That shared time zone means a resident in Charleston can book a morning appointment without doing any mental math about hours. It also means the scheduling experience is identical to what someone would see whether they live in Vermont or Florida. South Carolina does not have a YHN clinic — none in Columbia, Greenville, Spartanburg, Myrtle Beach, or Hilton Head Island — so all program visits happen by secure video. In-person physical exams and chiropractic adjustments are available only at the two practice locations: 5 W Chestnut Ave in Merchantville, New Jersey, and 350 N Main St #201 in Chalfont, Pennsylvania.",
    },
    {
      type: "p",
      text: "With a state population that skews older than the national average and health indicators that run above medians for several chronic conditions, South Carolina residents have reason to think carefully about proactive health planning. The information below covers what is available, how it works, and what to expect when you reach out.",
    },
    {
      type: "h2",
      text: "Upstate, Midlands, and Lowcountry",
    },
    {
      type: "p",
      text: "South Carolina's three main regions each have a distinct character. The Upstate — anchored by Greenville and Spartanburg — has a mix of manufacturing, healthcare systems, and outdoor recreation near the Blue Ridge. The Midlands places Columbia at the center, serving as the state capital and a hub for government, education, and distribution. The Lowcountry coast draws residents and visitors to Charleston's historic peninsula, Hilton Head Island's communities, and Myrtle Beach's long stretch of shoreline.",
    },
    {
      type: "p",
      text: "None of these areas has a Your Health Now office. Distance does not matter for the program: every consult, follow-up, and check-in happens over secure video regardless of where in South Carolina you are sitting.",
    },
    {
      type: "h2",
      text: "Healthy aging and a proactive plan in South Carolina",
    },
    {
      type: "p",
      text: "According to the U.S. Census Bureau's ACS 2024 1-year estimate, 19.8% of South Carolina residents are 65 or older, compared with 18.0% nationally. That means South Carolina has a larger share of older adults than the country as a whole. For many people approaching or past 65, the question shifts from treating a single diagnosis to staying functional, sharp, and independent — and that is exactly the kind of goal a health optimization program is built around.",
    },
    {
      type: "p",
      text: "Health Optimization Programs offer structured 6- or 12-month pathways for people who want a proactive plan around energy, hormones, weight and metabolism, longevity, heart health, brain health, and related goals — even without a major or complex illness. Available program areas include the [Healthy Weight & Metabolism Program](/health-optimization-programs), Longevity & Healthy Aging, Heart Health Optimization, Energy Restoration, Hormone Balance & Vitality, and Brain Health & Cognitive Performance. You can review all of them on the [programs page](/health-optimization-programs) to see which aligns with what you are working on.",
    },
    {
      type: "p",
      text: "A program does not replace your own primary care doctor. It works alongside the care you already receive, adding a structured plan and regular telehealth check-ins focused on your goals. If urgent symptoms arise between visits, you go to a local physician or the ER — not the video platform. In a mental health crisis, call or text 988.",
    },
    {
      type: "h2",
      text: "What South Carolina residents can book, and what stays in New Jersey and Pennsylvania",
    },
    {
      type: "p",
      text: "South Carolina residents are eligible for Health Optimization Programs delivered entirely by secure video. These programs run on either a 6-month or 12-month timeline and are led by Dr. Lillee Chianese, DC, ART, CPSC, NRCME. The process begins with a complimentary 30-minute consult — a fit check, not a diagnosis — booked through Jane App or by calling (609) 651-7436. If you choose to continue, the program starts with a 90-minute telehealth visit for intake, goal setting, and selecting your timeframe.",
    },
    {
      type: "p",
      text: "Personalized Clinical Care — the functional medicine telehealth track led by Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP — is offered only to residents of New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. South Carolina is not on that list. Personalized Clinical Care is designed for more complex or ongoing illness.",
    },
    {
      type: "p",
      text: "What remains available in South Carolina is the full Health Optimization Programs track, plus the option to travel to one of the two physical clinics if you want an in-person exam or chiropractic adjustment. The [locations page](/locations) has addresses and hours for both offices. Licensing and scope are confirmed before a first visit; telehealth rules vary by state and provider type, so the practice verifies what applies to your situation during the initial consult.",
    },
    {
      type: "h2",
      text: "South Carolina health figures from CDC and Census",
    },
    {
      type: "p",
      text: "The numbers below come from two national sources — the U.S. Census Bureau's ACS 2024 1-year estimate and CDC's BRFSS 2024 crude prevalence data. They describe South Carolina residents in general, not YHN patients, but they provide context for why proactive health planning may be relevant across the state.",
    },
    {
      type: "ul",
      items: [
        "19.8% of South Carolina residents are 65 or older (Census Bureau ACS 2024), compared with 18.0% nationally.",
        "13.9% of South Carolina adults reported being told by a doctor that they have diabetes (CDC BRFSS 2024; median for states and D.C. is 12.0%).",
        "30.6% of South Carolina adults reported being told they have arthritis (CDC BRFSS 2024; median 27.3%).",
        "Adult obesity stands at 34.6% (CDC BRFSS 2024; median 34.2%).",
        "19.7% of adults described their health as fair or poor (CDC BRFSS 2024; median 18.6%).",
        "10.1% of South Carolina adults had no health insurance (CDC BRFSS 2024; median 7.5%).",
      ],
    },
    {
      type: "p",
      text: "Several of these figures run above the national median — particularly diabetes, arthritis, self-rated health, and lack of coverage. The obesity figure sits close to the median. Taken together, they suggest a state where chronic conditions are common and where many residents may benefit from attention to metabolic health, joint function, and preventive planning before problems escalate.",
    },
    {
      type: "h2",
      text: "Booking on Eastern time",
    },
    {
      type: "p",
      text: "South Carolina is on Eastern time year-round, including daylight saving. Both YHN clinics — Merchantville, NJ and Chalfont, PA — are also on Eastern time, and the booking calendar runs on that same clock. A resident in Charleston or Columbia can open the scheduling link and see available slots without converting hours.",
    },
    {
      type: "p",
      text: "Clinics are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. The booking calendar reflects Eastern time regardless of where you are located. For telehealth program visits, the same applies: your appointment time appears in Eastern, which is your local time if you are anywhere in South Carolina.",
    },
    {
      type: "p",
      text: "To start the process, book your complimentary 30-minute consult through Jane App or call (609) 651-7436. The consult is a conversation about your goals, your current health picture, and whether a program makes sense for you. It is not a diagnosis and does not commit you to anything beyond that first conversation.",
    },
    {
      type: "h2",
      text: "Who leads the visits",
    },
    {
      type: "p",
      text: "Health Optimization Programs are led by Dr. Lillee Chianese, DC, ART, CPSC, NRCME. She is not an MD. She is a Doctor of Chiropractic (Sherman College, summa cum laude), Webster Technique Certified, an Elite Provider in Active Release Technique (ART), an instructor for the Certification in Patient-Specific Chiropractic (CPSC), and a Nationally Registered Certified Medical Examiner (NRCME).",
    },
    {
      type: "p",
      text: "Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, leads Personalized Clinical Care for residents in the states where that service is available. South Carolina residents are not eligible for that track, but Dr. Lillee leads all program visits for telehealth patients regardless of state.",
    },
    {
      type: "p",
      text: "You can read more about both providers on the [meet the doctor page](/meet-the-doctor). Every program visit happens by secure video, and every new patient starts with the complimentary 30-minute fit-check consult before committing to a 6- or 12-month pathway.",
    },
    {
      type: "h2",
      text: "Questions worth bringing to a South Carolina consult",
    },
    {
      type: "p",
      text: "A complimentary consult works well when you come prepared with context about your health history and what you are hoping to change. You do not need a full medical record in hand, but having a few specifics ready helps the conversation stay focused.",
    },
    {
      type: "ul",
      items: [
        "What is your primary goal — energy, weight and metabolism, hormones, heart health, brain health, longevity — and why now?",
        "What diagnoses or medications are you currently managing with your local physician?",
        "Have you had recent lab work, and do you have copies or a summary?",
        "What does a typical day look like in terms of sleep, movement, food, and stress?",
        "Have you been part of a structured health program before, and what worked or did not?",
        "Are there barriers to attending regular video visits — connectivity, privacy at home, scheduling around work or caregiving?",
        "What would tell you at the six- or twelve-month mark that the program was worth your time?",
      ],
    },
    {
      type: "p",
      text: "These questions are starting points, not a checklist. The consult is a conversation. If you are unsure which program area fits, bring what you know and let the discussion narrow it down. Educational information on the site — including articles on [functional medicine vs. conventional approaches](/articles/functional-medicine-vs-conventional) and [personalized nutrition](/articles/personalized-nutrition-functional-medicine) — can help you think through priorities before you book, though none of it constitutes a diagnosis or replaces an in-person exam.",
    },
  ],
  faqs: [
    {
      q: "Does South Carolina have a Your Health Now clinic?",
      a: "No. There is no YHN office anywhere in South Carolina — not in Charleston, Columbia, Greenville, Spartanburg, Myrtle Beach, or Hilton Head Island. Health Optimization Programs are delivered by secure video to South Carolina residents. In-person physical exams and chiropractic adjustments are available only at the Merchantville, NJ and Chalfont, PA clinics.",
    },
    {
      q: "Is Personalized Clinical Care available in South Carolina?",
      a: "Not currently. Personalized Clinical Care — functional medicine telehealth with Dr. Chris Chianese — is offered to residents of New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. South Carolina is not on that list. Health Optimization Programs led by Dr. Lillee Chianese are available to South Carolina residents.",
    },
    {
      q: "Do I need to convert time zones when booking?",
      a: "No. South Carolina runs on Eastern time, the same as both clinics and the booking calendar. A slot listed at 10:00 a.m. Eastern is 10:00 a.m. for you whether you are in Greenville or Charleston.",
    },
    {
      q: "What happens during the complimentary 30-minute consult?",
      a: "It is a fit check, not a diagnosis. You discuss your goals, health background, and whether a Health Optimization Program makes sense for your situation. You can book through Jane App or by calling (609) 651-7436.",
    },
    {
      q: "Does a Health Optimization Program replace my primary care doctor?",
      a: "No. The program works alongside your existing primary care. Your local physician remains your go-to for acute illness, urgent symptoms, and routine in-person needs. If something urgent arises between telehealth visits, you see a local physician or go to the ER.",
    },
    {
      q: "How long does a program last, and can I choose?",
      a: "Programs run on either a 6-month or 12-month timeline. You select your preferred duration during the 90-minute intake visit after the initial consult. The longer timeframe allows more room for gradual changes in areas like metabolism, hormones, and cognitive health.",
    },
    {
      q: "What if I want an in-person chiropractic adjustment while on a program?",
      a: "In-person exams and adjustments happen at the two physical clinics — Merchantville, NJ and Chalfont, PA. A South Carolina resident would need to travel to one of those offices for hands-on care. The [locations page](/locations) lists addresses and hours for both.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. South Carolina adult obesity 34.6%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. South Carolina 19.8%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. South Carolina, 2024 crude prevalence: ever told they have diabetes 13.9% (median 12.0%); ever told they have arthritis 30.6% (median 27.3%); fair or poor health 19.7% (median 18.6%); no health insurance 10.1% (median 7.5%).`,
    },
  ],
};

export default southCarolina;

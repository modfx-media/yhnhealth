import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Final Florida copy, Nov 13, 2026. */
/** Dec 9, 2026: shared credential and program-blurb text replaced with one link line; state-specific CDC BRFSS 2024 figures added (see Sources). */
const florida: HoStatePage = {
  slug: "florida",
  name: "Florida",
  abbreviation: "FL",
  presence: "fm-telehealth",
  title: "Health Optimization Telehealth in Florida | YHN",
  metaDescription: "Florida residents can start a Health Optimization Program by video with Dr. Lillee, or use our existing functional medicine telehealth page.",
  h1: "Health Optimization Programs by Telehealth in Florida",
  primaryKeyword: "health optimization telehealth in Florida",
  blocks: [
    {
      type: "p",
      text: "Florida already has a functional medicine telehealth guide on this site. What you are reading now is for something different.",
    },
    {
      type: "p",
      text: "[Functional Medicine Telehealth in Florida](/functional-medicine/florida) is the home for Personalized Clinical Care: doctor-led functional medicine with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, for more complex or ongoing illness, by secure video, with no Florida office. If that is the care you need, go there. What follows is the twelve [Health Optimization Programs](/health-optimization-programs) \u2014 structured 6- or 12-month pathways for people who want a proactive plan around longevity, heart health, metabolism, hormones, energy, and related goals, even if they are not dealing with a major or complex condition.",
    },
    {
      type: "p",
      text: "Both offers are open to Florida residents. Both are video only. Neither one includes a chiropractic adjustment in Florida, because Your Health Now has no clinic in the state. The two physical offices remain 5 W Chestnut Ave, Merchantville, NJ 08109, and 350 N Main St #201, Chalfont, PA 18914. If you will not be traveling to either one, do not expect a local hands-on visit to be part of either pathway.",
    },
    {
      type: "h2",
      text: "What is available in Florida \u2014 and what is not",
    },
    {
      type: "p",
      text: "Available to Florida residents:",
    },
    {
      type: "ul",
      items: [
        "The [Health Optimization Programs](/health-optimization-programs), by secure video from the Keys to the Panhandle, beginning with a free 30-minute consult and then a ninety-minute video visit if you continue.",
        "Personalized Clinical Care, on the [Florida functional medicine telehealth](/functional-medicine/florida) page, for chronic, complex, or unresolved cases.",
        "Booking through Jane App or by calling (609) 651-7436.",
      ],
    },
    {
      type: "p",
      text: "Not available in Florida:",
    },
    {
      type: "ul",
      items: [
        "A Your Health Now office, a physical exam, or an adjustment. Those happen only in Merchantville or Chalfont.",
        "A single \u201cFlorida package\u201d that mixes a Health Optimization Program and Personalized Clinical Care into one product. They are different pathways. The free consult is where you choose.",
        "A prediction of a particular result. Program details are covered in the consult.",
        "A blanket licensing claim. As the Florida functional medicine page already states, telehealth licensing rules vary by state and by provider type, and the team confirms licensing and scope of practice before a first visit. Nothing here adds a new licensing statement on top of that.",
      ],
    },
    {
      type: "p",
      text: "Tampa, Orlando, and Miami are large and far apart, and so are Jacksonville, Tallahassee, and the panhandle. Care does not change by metro. Residents in all of those places, and in the Keys, use the same two statewide pathways: a Health Optimization Program by video, or functional medicine telehealth when that is the closer fit. The peninsula and the panhandle are not separate programs.",
    },
    {
      type: "h2",
      text: "How care works from Florida, including the panhandle clock",
    },
    {
      type: "p",
      text: "Most of Florida, from Miami and Orlando to Jacksonville and Tallahassee, keeps Eastern time like our offices. The western Panhandle, including Pensacola and Panama City, is on Central time, an hour behind. There, an 8:00 a.m. slot on the calendar is 7:00 a.m. local, and the latest posted 8:00 p.m. Eastern hour is 7:00 p.m.",
    },
    {
      type: "p",
      text: "The complimentary consult is a fit check with Dr. Lillee, not a treatment visit and not a diagnosis. If a Health Optimization Program is the right path, it begins with a 90-minute telehealth visit: intake, goal setting, and the choice of a 6-month or 12-month pathway. If Personalized Clinical Care is the right path, follow the process described on the [Florida functional medicine](/functional-medicine/florida) page rather than starting a program that is not built for a complex case. Professional supplements, when recommended in a program, are purchased separately.",
    },
    {
      type: "h2",
      text: "Florida\u2019s numbers, from the Census Bureau and the CDC",
    },
    {
      type: "p",
      text: "These figures are about the state, not about outcomes in our practice.",
    },
    {
      type: "p",
      text: "Florida is the oldest of the states we cover. The Census Bureau\u2019s 2024 ACS 1-year estimates put 21.8% of Floridians at 65 or older, against 18.0% nationally. That is why this guide starts with the [Longevity & Healthy Aging](/health-optimization-programs) and [Heart Health Optimization](/health-optimization-programs) programs. People in Miami, Tampa, and Naples often want a longevity clinic down the road. We do not have one anywhere in Florida, so the work happens on video. Neither program is emergency or hospital care, and neither replaces a Florida physician when something urgent comes up.",
    },
    {
      type: "p",
      text: "Adult obesity in Florida was 29.6% on the CDC\u2019s 2024 BRFSS maps. Weight, cravings, and metabolism goals belong to the [Healthy Weight & Metabolism Program](/health-optimization-programs), the third one this guide points to. The rest of the programs are open to Floridians too.",
    },
    {
      type: "p",
      text: "The same 2024 CDC survey, the Behavioral Risk Factor Surveillance System, asked about exercise and access to care. One Florida adult in four, 25.0%, reported no physical activity outside work in the past month, compared with a 21.8% median for the states and D.C. 17.7% had no personal doctor or provider, and 14.3% said cost had kept them from seeing a doctor they needed in the past year, against an 11.5% median.",
    },
    {
      type: "p",
      text: "Those two access numbers are why we keep saying a program sits next to local care. If you are one of the Floridians without a regular doctor, a Florida primary care visit is worth booking too, especially past 65, when routine screenings add up.",
    },
    {
      type: "p",
      text: "If what you need is help with a long, complicated illness rather than a proactive plan, do not start here. Use [Functional Medicine Telehealth in Florida](/functional-medicine/florida). If fatigue, hormones, or gut health is part of the picture and you are still sorting out which path you are on, the articles on [functional medicine and fatigue](/articles/functional-medicine-fatigue-root-causes), [hormones and thyroid](/articles/functional-medicine-hormone-thyroid), and [gut health](/articles/functional-medicine-gut-health) are useful background before the consult.",
    },
    {
      type: "h2",
      text: "Who you see",
    },
    {
      type: "p",
      text: "Health Optimization visits are with a Doctor of Chiropractic, not an MD. Training and background are on [Meet the Doctor](/meet-the-doctor), and every program is described on the [programs page](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "Florida functional medicine visits have their own clinician and are described on the [Florida functional medicine](/functional-medicine/florida) page.",
    },
    {
      type: "h2",
      text: "How to start",
    },
    {
      type: "p",
      text: "Book a complimentary 30-minute consult through Jane App, or call (609) 651-7436. Convert the slot if you live in the Central-time panhandle. If you already know you need Personalized Clinical Care, start from [Functional Medicine Telehealth in Florida](/functional-medicine/florida) instead. All published states are listed on the [states hub](/states). Clinic addresses, for anyone who will travel, are on [Locations](/locations). In-person [family chiropractic care](/family-chiropractic-care) is only at those two offices, not in Florida. For a general question, [contact us](/contact-us).",
    },
    {
      type: "p",
      text: "Educational information on this website is not a diagnosis or a substitute for an in-person exam. See the [medical disclaimer](/medical-disclaimer).",
    },
  ],
  faqs: [
    {
      q: "How is Health Optimization different from Functional Medicine Telehealth in Florida?",
      a: "Health Optimization is the twelve programs, which are proactive, structured pathways. [Functional Medicine Telehealth in Florida](/functional-medicine/florida) is for Personalized Clinical Care, the pathway for more complex or ongoing illness. Both are open to Florida residents, both are video only, and the free consult is where you choose.",
    },
    {
      q: "Is there a Your Health Now office in Florida?",
      a: "No. The only physical clinics are in Merchantville, New Jersey, and Chalfont, Pennsylvania. Florida residents are seen by telehealth only, for both programs and functional medicine.",
    },
    {
      q: "I live in Pensacola or Panama City. How do I book?",
      a: "You are on Central time, one hour behind the booking calendar. Subtract an hour from the Eastern-time slot you see. Most of the rest of Florida, including Tampa, Orlando, and Miami, stays on Eastern time and does not convert.",
    },
    {
      q: "Can I get a chiropractic adjustment in Florida through this program?",
      a: "No. Adjustments and physical exams are only at the New Jersey and Pennsylvania clinics. Florida Health Optimization visits are video only, just as Florida functional medicine visits are video only.",
    },
    {
      q: "Does a functional medicine or health optimization clinician have to go to medical school?",
      a: "Not always. Florida\u2019s Health Optimization and functional medicine visits are both with Doctors of Chiropractic, not MDs. Training for each is on [Meet the Doctor](/meet-the-doctor).",
    },
    {
      q: "What is the difference between functional medicine and holistic medicine?",
      a: "Those labels are used loosely, and they are not interchangeable licenses. At Your Health Now, Florida residents can use a structured Health Optimization Program with Dr. Lillee or, when the case is more complex, Personalized Clinical Care with Dr. Chris, both by video. We do not compare every holistic or naturopathic model in Florida.",
    },
    {
      q: "Who can explain how a Florida program is set up?",
      a: "The free 30-minute consult covers it, or call (609) 651-7436. Panhandle residents on Central time should adjust the slot first.",
    },
    {
      q: "I live in Tampa, Orlando, or Miami. Is there a city-specific program?",
      a: "No. Care is statewide. Patients anywhere in Florida, including Tampa, Orlando, and Miami, are seen by telehealth. The program and the functional medicine pathway are the same offer in those cities as in Jacksonville, Tallahassee, and the panhandle.",
    },
  ],
  sources: [
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Florida 21.8%; United States 18.0%; Pennsylvania 20.4%; New York 18.9%; New Jersey 18.0%; California 16.5%.`,
    },
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Florida adult obesity 29.6%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Florida, 2024 crude prevalence: no leisure-time physical activity 25.0% (median 21.8%); no personal doctor or health care provider 17.7% (median 16.1%); could not see a doctor because of cost 14.3% (median 11.5%).`,
    },
  ],
};

export default florida;

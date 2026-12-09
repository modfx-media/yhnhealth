import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Final Georgia copy, Nov 13, 2026. Broken article URLs were retargeted to /articles/functional-medicine-fatigue-root-causes. */
/** Dec 9, 2026: shared credential and program-blurb text replaced with one link line; state-specific CDC BRFSS 2024 figures added (see Sources). */
const georgia: HoStatePage = {
  slug: "georgia",
  name: "Georgia",
  abbreviation: "GA",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Georgia | YHN",
  metaDescription: "Georgia residents can start a Health Optimization Program by video with Dr. Lillee Chianese. There is no YHN clinic in Georgia, including metro Atlanta.",
  h1: "Health Optimization Programs by Telehealth in Georgia",
  primaryKeyword: "health optimization telehealth in Georgia",
  blocks: [
    {
      type: "p",
      text: "Atlanta is where most Georgians start looking for a clinician they can drive to, and Savannah, Augusta, Macon, and Columbus are not the same trip. Your Health Now does not have a Georgia clinic in any of those cities. A video visit will not stand in for an in-town exam room in Buckhead or Midtown. What we can offer from Georgia is honest telehealth with Dr. Lillee, not a pretend Atlanta office.",
    },
    {
      type: "p",
      text: "From inside the Perimeter to Savannah, Augusta, Macon, and Columbus, what Georgians can book is a Health Optimization Program on video. People use it when they want a plan for energy, hormones, metabolism, or aging well, and they are not arriving with a complicated illness that ordinary care has already failed to sort out. A short fit-check call happens first. If you continue, there is a ninety-minute video intake, followed by a six- or twelve-month program.",
    },
    {
      type: "p",
      text: "Personalized Clinical Care, our functional medicine pathway for complex or long-running illness, is not listed for Georgia. Florida, across the state line, is on that list on the [Functional Medicine](/functional-medicine) page and has its own pages, but those pages are for people who live in Florida. Florida residents should use [Health Optimization in Florida](/health-optimization-programs/florida) or [Functional Medicine Telehealth in Florida](/functional-medicine/florida).",
    },
    {
      type: "h2",
      text: "What is open in Georgia \u2014 and what is not",
    },
    {
      type: "p",
      text: "Open to Georgia residents:",
    },
    {
      type: "ul",
      items: [
        "Any of the [Health Optimization Programs](/health-optimization-programs) over secure video, from Dalton and Rome down to Valdosta and the Golden Isles.",
        "A free half-hour fit-check consult. Book it in Jane App or call (609) 651-7436.",
      ],
    },
    {
      type: "p",
      text: "Not offered in Georgia:",
    },
    {
      type: "ul",
      items: [
        "No clinic inside the Perimeter, in Midtown, in Savannah, or in Augusta. An adjustment or a hands-on exam is only at Merchantville, New Jersey, 5 W Chestnut Ave, or Chalfont, Pennsylvania, 350 N Main St #201. Hartsfield-Jackson can get you on a plane. The program itself does not require that ticket.",
        "Personalized Clinical Care is not listed for Georgia. Florida\u2019s functional medicine page is for Florida residents. A Georgia address near the state line does not switch you onto it.",
        "Nothing here states that Dr. Lillee holds every Georgia license. Scope is confirmed for where you live before a first appointment.",
      ],
    },
    {
      type: "h2",
      text: "How care works from Georgia",
    },
    {
      type: "p",
      text: "Georgia runs on Eastern time, as both of our offices do, so a slot on the calendar is the hour on your own clock.",
    },
    {
      type: "p",
      text: "Georgia keeps Eastern time from the mountains to the coast, so a 7:30 a.m. booking is 7:30 a.m. in Atlanta and in Savannah. Use Jane App or call (609) 651-7436 when you can actually talk, not from a security line at the airport. The opening call is a fit check. It does not diagnose you. If you continue, the next video visit runs about ninety minutes and sets history and goals, and then you choose six months or a year.",
    },
    {
      type: "p",
      text: "There is no separate Atlanta version of the program. People sometimes ask about the limits of this kind of care, and the limits from Georgia are plain: no local clinic, no hands-on visit, no Personalized Clinical Care pathway, and no replacement for a Georgia primary care relationship. The work that is open is the structured program with Dr. Lillee, by video.",
    },
    {
      type: "h2",
      text: "Georgia figures from the CDC and the Census Bureau",
    },
    {
      type: "p",
      text: "These are statewide numbers. None of them describe our patients.",
    },
    {
      type: "p",
      text: "In the CDC\u2019s 2024 BRFSS tables, 35.4% of Georgia adults reported a height and weight in the obesity range. Texas, at 35.6%, is the closest of the other states we cover. When weight or metabolism is the main goal, raise the [Healthy Weight & Metabolism Program](/health-optimization-programs) on the consult. We do not promise a result.",
    },
    {
      type: "p",
      text: "Georgia is a younger state. In the Census Bureau\u2019s 2024 ACS 1-year estimates, 15.8% of Georgians are 65 or older, compared with 18.0% across the U.S. Most Georgia callers are mid-career, and what they bring up tends to be long days, flights out of Hartsfield-Jackson, and feeling flat by mid-afternoon. Those conversations usually land on [Energy Restoration](/health-optimization-programs) or [Hormone Balance & Vitality](/health-optimization-programs). A good primer is [our article on fatigue](/articles/functional-medicine-fatigue-root-causes).",
    },
    {
      type: "p",
      text: "Cost came up in the same CDC survey. In 2024, 16.4% of Georgia adults said there was a time in the past year when they needed a doctor but did not go because of what it would cost. The median for the states and D.C. was 11.5%. 23.0% said they had done no exercise at all outside work in the past month, and 12.8% said a doctor had told them they have diabetes.",
    },
    {
      type: "p",
      text: "We mention cost because the consult is free, and its job is to answer one question straight: is a paid program a good use of your money right now? If a covered visit with a Georgia primary care doctor, or diabetes follow-up, should come first, we will say that.",
    },
    {
      type: "p",
      text: "Anyone in Georgia can still choose the [Longevity & Healthy Aging Program](/health-optimization-programs), and the rest of the programs page is open too, gut health and inflammation included. Reading first? Try [functional medicine and gut health](/articles/functional-medicine-gut-health) or [inflammation and chronic illness](/articles/inflammation-chronic-illness).",
    },
    {
      type: "p",
      text: "Bring up a long, tangled illness on the first call if that is what is going on. We will not bend a program around care that is not offered in Georgia.",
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
      text: "Georgians also ask how functional medicine differs from integrative medicine. People use the two words loosely, and neither one is a license. What is open to you from Georgia is a structured program by video.",
    },
    {
      type: "h2",
      text: "How to start",
    },
    {
      type: "p",
      text: "Book a complimentary 30-minute consult through Jane App, or call (609) 651-7436. You do not convert the time. You can also [contact us](/contact-us) if you have a question that is not the consult itself. Published states are listed on the [states hub](/states). Clinic addresses, if you ever need them, are on [Locations](/locations). In-person [family chiropractic care](/family-chiropractic-care) is only at those two offices, not in Georgia.",
    },
    {
      type: "p",
      text: "Educational information on this website is not a diagnosis or a substitute for an in-person exam. See the [medical disclaimer](/medical-disclaimer).",
    },
  ],
  faqs: [
    {
      q: "Do you have a clinic in Atlanta?",
      a: "No. Nothing in metro Atlanta, Savannah, Augusta, or anywhere else in Georgia. Georgians do the whole program on secure video.",
    },
    {
      q: "Can Georgians get the functional medicine pathway, or just the programs?",
      a: "Just the Health Optimization Programs for now. Personalized Clinical Care is listed in other states, and Georgia is not one of them.",
    },
    {
      q: "I live in Georgia, near the Florida line. Can I use your Florida functional medicine page?",
      a: "That page is for Florida residents. If you live in Georgia, this Health Optimization page is the offer currently listed for you. If you live in Florida, use [Health Optimization in Florida](/health-optimization-programs/florida) or [Functional Medicine Telehealth in Florida](/functional-medicine/florida).",
    },
    {
      q: "Do I need to convert the booking time from Georgia?",
      a: "No. Georgia and the calendar are both on Eastern time, so 7:30 a.m. on the calendar is 7:30 a.m. in Atlanta or Savannah.",
    },
    {
      q: "Is a chiropractic adjustment part of a Georgia program?",
      a: "No. Adjustments and exams are hands-on and only happen at the New Jersey and Pennsylvania offices. From Georgia it is all video.",
    },
    {
      q: "What does this offer leave out for someone in Georgia?",
      a: "A local clinic, an in-person exam, adjustments, emergency care, and the clinical pathway for complex illness. It also does not replace your Georgia primary care doctor. Licensing and scope are checked before the first visit.",
    },
    {
      q: "What if my health problem is bigger than a program?",
      a: "Tell us on the free consult. If the clinical pathway is not open in Georgia, the right step may be local care instead of a program stretched past what it is for.",
    },
    {
      q: "Is the consult really free?",
      a: "Yes. It costs nothing, and its purpose is to work out whether a paid program makes sense for you. In 2024, 16.4% of Georgia adults told the CDC they had skipped a needed doctor visit because of cost, so we take that question seriously.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Georgia adult obesity 35.4%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Georgia 15.8%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Georgia, 2024 crude prevalence: could not see a doctor because of cost 16.4% (median 11.5%); no leisure-time physical activity 23.0% (median 21.8%); ever told they have diabetes 12.8%.`,
    },
  ],
};

export default georgia;

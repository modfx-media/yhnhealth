import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Final Oregon copy, Nov 13, 2026. Copy kept as written. */
/** Dec 9, 2026: shared credential and program-blurb text replaced with one link line; state-specific CDC BRFSS 2024 figures added (see Sources). */
const oregon: HoStatePage = {
  slug: "oregon",
  name: "Oregon",
  abbreviation: "OR",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Oregon | YHN",
  metaDescription: "Oregon residents can start a Health Optimization Program by video with Dr. Lillee Chianese. There is no YHN clinic in Oregon. Book against Pacific time.",
  h1: "Health Optimization Programs by Telehealth in Oregon",
  primaryKeyword: "health optimization telehealth in Oregon",
  blocks: [
    {
      type: "p",
      text: "A Portland morning is already three hours underway when Merchantville is opening its doors, and that is the booking problem for almost all of Oregon. Someone finishing a night shift at OHSU, sitting in an I-5 backup out of Salem, or getting kids out the door in Eugene cannot use the first hours printed on a New Jersey calendar. The weekday window posted for the clinics runs until 8:00 p.m. on the East Coast, which is mid-afternoon on the Willamette and on the coast. Choose the hour you can actually close a door in Oregon, then translate that hour into New Jersey time before you confirm it.",
    },
    {
      type: "p",
      text: "West of the Cascades, including Portland, the Willamette Valley, and the coast, the clock is Pacific. East of the mountains the picture changes in one county: most of Malheur County, up against Idaho, uses Mountain time, only two hours behind New Jersey rather than three. Ontario and the ranch towns around it should not borrow Portland\u2019s conversion. If you are not sure which side of that county line you live on, name the town on the call before a slot is locked.",
    },
    {
      type: "p",
      text: "From an Oregon address the visit is a Health Optimization Program, held on video. There is no Your Health Now room in Portland, Eugene, Salem, Bend, or Medford. The longer pathway for complex or ongoing illness, Personalized Clinical Care, is also not listed for this state. Washington, across the Columbia, is one of the nine places where that clinical pathway is published. A Portland ZIP code does not put you on Washington\u2019s page. If you live in California, use the California Health Optimization page instead of this one: [Health Optimization in California](/health-optimization-programs/california). The nine-place list itself is on [Functional Medicine](/functional-medicine).",
    },
    {
      type: "p",
      text: "Portland, Eugene, and Bend are the cities people name when they picture Oregon care, and they are hours apart. None of them has a Your Health Now waiting room. A patient in the Pearl and a patient in Bend get the same video visit with Dr. Lillee. The coast and the dry side of the state are included in that same visit.",
    },
    {
      type: "h2",
      text: "What is open in Oregon \u2014 and what is not",
    },
    {
      type: "p",
      text: "Open to Oregon residents:",
    },
    {
      type: "ul",
      items: [
        "Any [Health Optimization Program](/health-optimization-programs) over secure video, from Astoria to Ontario and Klamath Falls.",
        "A free 30-minute fit check, bookable in Jane App or by phone at (609) 651-7436.",
      ],
    },
    {
      type: "p",
      text: "Not offered in Oregon:",
    },
    {
      type: "ul",
      items: [
        "No exam room in the Pearl, in Beaverton, in Bend, or anywhere else in Oregon. An adjustment or a hands-on exam means traveling to Merchantville, New Jersey (5 W Chestnut Ave) or Chalfont, Pennsylvania (350 N Main St #201). The video program does not assume you will make that trip.",
        "Personalized Clinical Care, the pathway for complex or ongoing illness, is published for nine other places, Washington among them. It is not published for Oregon. A Portland street address, on its own, does not change that.",
        "Nothing here claims Dr. Lillee holds every Oregon license. Scope is checked with you before a first appointment, because the rules depend on the state and on the kind of visit.",
      ],
    },
    {
      type: "p",
      text: "People who live in Oregon sometimes ask what naturopaths may do in the state, or where someone nearby can get mental health help. Your Health Now is not a naturopathic clinic, and this guide is not a mental-health crisis resource. Telehealth for these programs is with Dr. Lillee, a chiropractic physician (DC, ART, CPSC, NRCME). Her training is on [Meet the Doctor](/meet-the-doctor). If you need urgent mental-health support, use local emergency services or a local clinician; do not use this program as a stand-in for that care.",
    },
    {
      type: "h2",
      text: "How care works from Oregon, including the time change",
    },
    {
      type: "p",
      text: "You start with a half-hour fit check, booked through Jane App or by calling (609) 651-7436. Dr. Lillee uses it to hear why you called and whether a proactive program makes sense from where you actually live, whether that is inner Portland, a coast town, or the dry side of the state. The call does not diagnose you and it does not enroll you. If you continue, the next meeting is ninety minutes on video for history and goals, and then you decide whether to stay six months or a year.",
    },
    {
      type: "p",
      text: "Here is how a few real Oregon days line up with the New Jersey clock, so you are not guessing:",
    },
    {
      type: "ul",
      items: [
        "Noon in Merchantville is 9:00 a.m. in Portland, Eugene, and Bend.",
        "Mid-afternoon in New Jersey, 3:00 p.m. there, is noon on the Willamette and on the coast.",
        "The last posted clinic hour, 8:00 p.m. in New Jersey, is 5:00 p.m. west of the Cascades.",
        "In the Mountain-time part of Malheur County that same last hour is 6:00 p.m., not 5:00.",
      ],
    },
    {
      type: "p",
      text: "There is no separate Portland or Bend version of the program. Distance to our clinics is measured in a cross-country trip, not in a drive down I-5, so the work is designed to be finished by video whether you live in the Portland metro, the Willamette Valley, the coast, Central Oregon, or the east.",
    },
    {
      type: "h2",
      text: "Oregon in the public health data",
    },
    {
      type: "p",
      text: "These are statewide figures from the Census Bureau and the CDC. None of them describe our patients.",
    },
    {
      type: "p",
      text: "Oregon skews older than the U.S. In the Census Bureau\u2019s 2024 ACS 1-year estimates, 19.9% of Oregonians are 65 or older, compared with 18.0% nationally and 14.0% in Texas. So this guide leads with [Longevity & Healthy Aging](/health-optimization-programs) and [Heart Health Optimization](/health-optimization-programs). Neither is emergency care, and neither takes the place of an Oregon physician when symptoms are urgent.",
    },
    {
      type: "p",
      text: "Oregon\u2019s adult obesity rate on the CDC\u2019s 2024 BRFSS maps is 33.5%, lower than Michigan, Ohio, Texas, or Georgia but still about one adult in three. For weight or metabolism goals, ask about the [Healthy Weight & Metabolism Program](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "Two other Oregon answers in the CDC\u2019s 2024 Behavioral Risk Factor Surveillance System are worth knowing. 27.3% of adults said a health professional had told them they have a depressive disorder, compared with a 22.0% median for the states and D.C. And 74.5% had a routine checkup in the past year, below the 79.2% median.",
    },
    {
      type: "p",
      text: "Oregonians are active, though. Only 19.0% reported no exercise outside work in the past month, under the 21.8% median and the lowest of the ten states we cover. A program can build on that. It cannot treat depression. If low mood is the main thing going on, an Oregon mental health clinician or your doctor is the right first call, and 988 is there by phone or text in a crisis.",
    },
    {
      type: "p",
      text: "Hormone-related symptoms, such as poor sleep, low energy, or changes in weight and mood, fall under the [Hormone Balance & Vitality Program](/health-optimization-programs). Useful reading first: [when functional medicine and conventional care each fit](/articles/functional-medicine-vs-conventional), plus [inflammation and chronic illness](/articles/inflammation-chronic-illness) or [personalized nutrition and functional medicine](/articles/personalized-nutrition-functional-medicine) if those are closer to your concerns.",
    },
    {
      type: "h2",
      text: "What this offer does not cover in Oregon",
    },
    {
      type: "p",
      text: "Here the offer is a structured program: intake paperwork, a ninety-minute first visit on video, then six or twelve months of follow-up. From Oregon it does not include a hands-on exam, an adjustment, urgent care, or the clinical pathway for complex illness, and it does not replace your Oregon primary care doctor. The clinician is also not a naturopathic physician.",
    },
    {
      type: "p",
      text: "Health Optimization visits are with a Doctor of Chiropractic, not an MD. Training and background are on [Meet the Doctor](/meet-the-doctor), and every program is described on the [programs page](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "If the consult shows your situation is more than a program can handle, we will point you toward local care in Oregon instead.",
    },
    {
      type: "h2",
      text: "How to start",
    },
    {
      type: "p",
      text: "Book a complimentary 30-minute consult through Jane App, or call (609) 651-7436, and convert the slot to Pacific time \u2014 or to Mountain time if you live in the part of Malheur County that uses it \u2014 before you confirm it. You can also [contact us](/contact-us) if you need help with the time conversion. Published states are listed on the [states hub](/states). Clinic addresses, if you ever need them, are on [Locations](/locations). In-person [family chiropractic care](/family-chiropractic-care) is only at those two offices, not in Oregon.",
    },
    {
      type: "p",
      text: "Educational information on this website is not a diagnosis or a substitute for an in-person exam. See the [medical disclaimer](/medical-disclaimer).",
    },
  ],
  faqs: [
    {
      q: "Do you have a clinic in Portland, Eugene, or Bend?",
      a: "No. There is no office anywhere in Oregon. Oregonians do the program on secure video, and our two physical offices are in Merchantville, New Jersey, and Chalfont, Pennsylvania.",
    },
    {
      q: "Is functional medicine telehealth offered in Oregon? What about Washington, next door?",
      a: "Personalized Clinical Care is not currently listed for Oregon. Oregon residents can use Health Optimization Programs by video. Washington is one of the nine places where the clinical pathway is already listed, but living in Oregon does not open that pathway. The complimentary consult is where we keep that distinction honest.",
    },
    {
      q: "What time should I book if I live in Oregon?",
      a: "The calendar is Eastern time. Most of Oregon is Pacific time, so subtract three hours. Posted hours that run until 8:00 p.m. Eastern close at 5:00 p.m. Pacific. If you live in the part of Malheur County that uses Mountain time, subtract two hours.",
    },
    {
      q: "Is an adjustment included for Oregon patients?",
      a: "No. Exams and adjustments only happen in person in New Jersey and Pennsylvania. From Oregon, every visit is on video.",
    },
    {
      q: "Is this a mental-health clinic?",
      a: "No. If you need urgent mental-health support, contact local emergency services or a local clinician. A Health Optimization Program is not a substitute for that care.",
    },
    {
      q: "I live in southern Oregon, near California. Is there a different program?",
      a: "No. Oregon residents use this statewide video program. If you live in California, use [Health Optimization in California](/health-optimization-programs/california).",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Oregon adult obesity 33.5%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Oregon 19.9%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Oregon, 2024 crude prevalence: ever told they have a depressive disorder 27.3% (median 22.0%); routine checkup within the past year 74.5% (median 79.2%); no leisure-time physical activity 19.0% (median 21.8%).`,
    },
  ],
};

export default oregon;

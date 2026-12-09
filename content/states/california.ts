import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Final California copy, Nov 13, 2026. */
/** Dec 9, 2026: shared credential and program-blurb text replaced with one link line; state-specific CDC BRFSS 2024 figures added (see Sources). */
const california: HoStatePage = {
  slug: "california",
  name: "California",
  abbreviation: "CA",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in California | YHN",
  metaDescription: "California residents can start a Health Optimization Program by video with Dr. Lillee Chianese. Book in Pacific time. There is no YHN clinic in California.",
  h1: "Health Optimization Programs by Telehealth in California",
  primaryKeyword: "health optimization california",
  blocks: [
    {
      type: "p",
      text: "California is three hours behind the clocks in our New Jersey and Pennsylvania clinics. That one fact should change how you book. The Your Health Now calendar and the posted clinic hours \u2014 Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern \u2014 are 4:30 a.m. to 5:00 p.m. Pacific. An early Eastern slot is still the middle of the night in Los Angeles, San Diego, San Jose, or Sacramento. A late-afternoon Pacific slot is already evening in Merchantville. Pick the time that exists on your clock, not the time that looks convenient on an East Coast calendar.",
    },
    {
      type: "p",
      text: "What you can book from California is a Health Optimization Program, run entirely over secure video. There is no Your Health Now clinic in the state, and Personalized Clinical Care, our functional medicine pathway for complex or long-running illness, is not listed for California. Arizona, one state over, is on that list. California is not. The current list is on the [Functional Medicine](/functional-medicine) page.",
    },
    {
      type: "p",
      text: "Los Angeles, San Diego, and San Francisco are where California patients most often expect a walk-in functional medicine office. That expectation is not a waiting room we have in any of those cities. Care for California residents is one statewide video program with Dr. Lillee, done from home.",
    },
    {
      type: "h2",
      text: "What is available in California \u2014 and what is not",
    },
    {
      type: "p",
      text: "Available to California residents:",
    },
    {
      type: "ul",
      items: [
        "Each of the [Health Optimization Programs](/health-optimization-programs) by secure video, from San Diego to Eureka and out to the Inland Empire.",
        "A free 30-minute consult first, through Jane App or at (609) 651-7436, to see whether a program fits.",
      ],
    },
    {
      type: "p",
      text: "Not available in California:",
    },
    {
      type: "ul",
      items: [
        "An office, an in-person exam, or an adjustment in California. Hands-on care only happens at 5 W Chestnut Ave, Merchantville, NJ, and 350 N Main St #201, Chalfont, PA, so for a Californian the whole program is on video.",
        "The functional medicine clinical pathway for complex or chronic illness. It is listed in other states, California is not one of them, and a Health Optimization Program is not a stand-in for it.",
        "A promised result. What a program can and cannot do for you is part of the consult.",
        "A blanket licensing claim for California. Telehealth rules differ by state and by type of provider, and licensing and scope are checked before your first visit.",
      ],
    },
    {
      type: "h2",
      text: "How care works from California, including the time change",
    },
    {
      type: "p",
      text: "Start with the free half-hour consult. It is a conversation about why you are calling, not a diagnosis and not treatment. If a program makes sense, the first paid visit is ninety minutes on video and covers your history and goals, and then you pick six or twelve months. Any professional supplements suggested along the way are bought separately.",
    },
    {
      type: "p",
      text: "Because the calendar is Eastern, it helps to translate a few anchors before you click a slot:",
    },
    {
      type: "ul",
      items: [
        "10:00 a.m. Eastern is 7:00 a.m. Pacific.",
        "1:00 p.m. Eastern is 10:00 a.m. Pacific.",
        "4:00 p.m. Eastern is 1:00 p.m. Pacific.",
        "8:00 p.m. Eastern, the close of posted clinic hours, is 5:00 p.m. Pacific.",
      ],
    },
    {
      type: "p",
      text: "There is no separate Southern California or Bay Area version of the program. Distance to our clinics is measured in plane tickets, not miles across the state, so the work is designed to be finished by video whether you live in San Diego, the Central Valley, the Bay Area, or far northern California.",
    },
    {
      type: "h2",
      text: "What California\u2019s public health numbers show",
    },
    {
      type: "p",
      text: "Everything in this section is statewide data from federal surveys. It is not a summary of our patients.",
    },
    {
      type: "p",
      text: "California\u2019s adult obesity rate on the CDC\u2019s 2024 BRFSS maps is 29.1%, one of the lower figures among the states we cover and near New York\u2019s 29.5%. Lower still means more than one adult in four. For weight and metabolism goals, the [Healthy Weight & Metabolism Program](/health-optimization-programs) is the one to raise on the consult.",
    },
    {
      type: "p",
      text: "Californians are younger than the national average. The Census Bureau\u2019s 2024 ACS 1-year estimates count 16.5% of residents at 65 or older, versus 18.0% nationally and 21.8% in Florida. Plenty of people in Los Angeles, San Diego, and the Bay Area still ask for a longevity clinic they can walk into. We do not have one there. The [Longevity & Healthy Aging](/health-optimization-programs) and [Heart Health Optimization](/health-optimization-programs) programs are done from home, and neither one is urgent care or a stand-in for a California physician when symptoms are sudden or severe.",
    },
    {
      type: "p",
      text: "Two answers from California adults in the CDC\u2019s 2024 Behavioral Risk Factor Surveillance System stand out. 20.3% said they have no one they consider their personal doctor or health care provider, compared with a 16.1% median for the states and D.C. And 75.0% had a routine checkup in the past year, below the 79.2% median, so about one Californian in four went more than a year without one.",
    },
    {
      type: "p",
      text: "Exercise is a brighter spot. 20.7% of California adults reported no physical activity outside work in the past month, a little under the 21.8% median. That is a reasonable base for a program, but it does not replace the checkup. If it has been a while since yours, book it with a California doctor alongside anything you do with us.",
    },
    {
      type: "p",
      text: "Hormone questions come up often from California callers. The [Hormone Balance & Vitality Program](/health-optimization-programs) covers that ground, and the article on [functional medicine, hormones, and thyroid](/articles/functional-medicine-hormone-thyroid) is good reading before the call. If inflammation or nagging pain is the bigger issue, start with [inflammation and chronic illness](/articles/inflammation-chronic-illness) or [personalized nutrition and functional medicine](/articles/personalized-nutrition-functional-medicine). The Inflammation & Pain Recovery Program is open to Californians as well.",
    },
    {
      type: "h2",
      text: "What this offer leaves out in California",
    },
    {
      type: "p",
      text: "People in California often ask what a functional medicine doctor actually does, how that differs from a regular doctor, and what the disadvantages are. Those are fair questions, especially where there is no in-state clinic and the more intensive clinical pathway is not offered.",
    },
    {
      type: "p",
      text: "On this offer you get a structured program: an intake, a ninety-minute first visit, six or twelve months of follow-up, and a functional medicine approach throughout. You do not get a local exam, an adjustment, urgent care, or the clinical pathway for complex illness while you live in California. It is also a poor fit if what you need is hands-on or hospital-level care.",
    },
    {
      type: "p",
      text: "Health Optimization visits are with a Doctor of Chiropractic, not an MD. Training and background are on [Meet the Doctor](/meet-the-doctor), and every program is described on the [programs page](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "If the consult turns up something bigger than a program, the right next step may be a California physician or specialist rather than us.",
    },
    {
      type: "h2",
      text: "How to start",
    },
    {
      type: "p",
      text: "Book a complimentary 30-minute consult through Jane App, or call (609) 651-7436, and convert the slot to Pacific time before you confirm it. You can also [contact us](/contact-us) if you need help with the time conversion or with a question that is not the consult itself. Published states are listed on the [states hub](/states). Clinic addresses, if you ever need them, are on [Locations](/locations).",
    },
    {
      type: "p",
      text: "Educational information on this website is not a diagnosis or a substitute for an in-person exam. See the [medical disclaimer](/medical-disclaimer).",
    },
  ],
  faqs: [
    {
      q: "Do you have a clinic in Los Angeles, San Diego, or San Francisco?",
      a: "No, and none anywhere else in California. Program visits are on secure video. Our two physical offices are in Merchantville, New Jersey, and Chalfont, Pennsylvania.",
    },
    {
      q: "Is Personalized Clinical Care, the functional medicine pathway, open in California?",
      a: "Not right now. Californians can join a Health Optimization Program by video. The clinical pathway for complex illness is listed in other states, and the Functional Medicine page names them.",
    },
    {
      q: "What time should I book if I live in California?",
      a: "The calendar is Eastern time. Subtract three hours for Pacific time. Posted hours that run until 8:00 p.m. Eastern close at 5:00 p.m. Pacific. Early morning Eastern slots are before a typical California workday starts.",
    },
    {
      q: "Who explains how a California program is set up?",
      a: "We go through it on the free 30-minute consult, or you can call (609) 651-7436. Change the slot to Pacific time before you confirm.",
    },
    {
      q: "What does a Health Optimization Program actually involve?",
      a: "A free 30-minute fit-check consult, then, if you continue, a 90-minute telehealth visit and a 6- or 12-month structured pathway with Dr. Lillee. It is not an in-person exam and not a chiropractic adjustment.",
    },
    {
      q: "What can this offer not do from California?",
      a: "It cannot give you a local visit, a physical exam, an adjustment, emergency care, or the clinical pathway for complex illness, and it does not replace your California doctor. Licensing and scope get confirmed before the first visit.",
    },
    {
      q: "Can I still use a program if I live far from a major metro, or only if I live in Los Angeles or the Bay Area?",
      a: "The program is open to California residents statewide. There is no metro requirement, because there is no California office to be near.",
    },
    {
      q: "Do I need a regular doctor in California to join a program?",
      a: "It is a good idea. In 2024, 20.3% of California adults told the CDC they had no personal doctor or provider. A video program works best next to local primary care, not in place of it.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. California adult obesity 29.1%; New York 29.5% and Florida 29.6% on the same table.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. California 16.5%; United States 18.0%; Pennsylvania 20.4%; Florida 21.8%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. California, 2024 crude prevalence: no personal doctor or health care provider 20.3% (median 16.1%); routine checkup within the past year 75.0% (median 79.2%); no leisure-time physical activity 20.7% (median 21.8%).`,
    },
  ],
};

export default california;

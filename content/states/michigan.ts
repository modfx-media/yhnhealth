import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_NNDSS_2023_HREF,
  CDC_NNDSS_2023_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Final Michigan copy, Nov 13, 2026. Copy kept as written. */
/** Dec 9, 2026: shared credential and program-blurb text replaced with one link line; state-specific CDC BRFSS 2024 figures added (see Sources). */
const michigan: HoStatePage = {
  slug: "michigan",
  name: "Michigan",
  abbreviation: "MI",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Michigan | YHN",
  metaDescription: "Michigan residents can start a Health Optimization Program by video with Dr. Lillee Chianese. There is no YHN clinic in Michigan on the Lower or Upper Peninsula.",
  h1: "Health Optimization Programs by Telehealth in Michigan",
  primaryKeyword: "health optimization telehealth in Michigan",
  blocks: [
    {
      type: "p",
      text: "Michigan is two peninsulas, not one metro, and Your Health Now does not have a clinic on either of them \u2014 not in Detroit, Grand Rapids, Ann Arbor, Lansing, Traverse City, or Marquette. We will not invent one.",
    },
    {
      type: "p",
      text: "Detroit, Grand Rapids, Ann Arbor, Lansing, Traverse City, and Marquette all book the same visit, because none of them has a Your Health Now office. On both peninsulas the work with Dr. Lillee Chianese, DC, ART, CPSC, NRCME is a proactive video program for energy, hormones, metabolism, and a longer view of health, for someone who is not in the middle of a complex illness. You begin with a short fit-check call. If it fits, the working session is ninety minutes on video, and you then stay with it for six months or for a year.",
    },
    {
      type: "p",
      text: "Personalized Clinical Care, the pathway for complex or ongoing illness, is not on the live list for Michigan. That list is on the [Functional Medicine](/functional-medicine) page and it names nine other places. If what you are dealing with has already been worked up and still is not explained, say that on the call. A Health Optimization page exists so Michigan residents can read the proactive offer. It is not a way to stretch a complex case into a proactive program.",
    },
    {
      type: "p",
      text: "Grand Rapids, Detroit, and Ann Arbor are different drives, and none of them is more the Michigan office than the others, because there is no Michigan office. A Grand Rapids patient is not sent to a different program from a Detroit patient. Ohio, next door, has its own Health Optimization guide at [Health Optimization in Ohio](/health-optimization-programs/ohio). If you live in Ohio, use that guide. If you live in Michigan, stay with this guide.",
    },
    {
      type: "h2",
      text: "What is open in Michigan \u2014 and what is not",
    },
    {
      type: "p",
      text: "Open to Michigan residents:",
    },
    {
      type: "ul",
      items: [
        "Any of the [Health Optimization Programs](/health-optimization-programs) on secure video, from Detroit and Grand Rapids up to Houghton and Sault Ste. Marie.",
        "A no-cost 30-minute consult first, in Jane App or at (609) 651-7436.",
      ],
    },
    {
      type: "p",
      text: "Not offered in Michigan:",
    },
    {
      type: "ul",
      items: [
        "No clinic on the Lower Peninsula and none above the bridge. An adjustment or a hands-on exam is a trip to Merchantville, New Jersey, at 5 W Chestnut Ave, or to Chalfont, Pennsylvania, at 350 N Main St #201. Lake-effect winters and the Mackinac crossing already make ordinary drives long. The video program does not add a flight to New Jersey.",
        "The complex-illness pathway is not listed for Michigan today. Whether you live in Grand Rapids or in Detroit, that does not create a local clinical office, and it does not add Michigan to the nine-place list.",
        "Nothing here asserts a Michigan license for every kind of visit. Before the first appointment the practice confirms that the conversation is appropriate for where you live.",
      ],
    },
    {
      type: "h2",
      text: "How care works from Michigan, including the Upper Peninsula clock",
    },
    {
      type: "p",
      text: "Lower Michigan and most of the Upper Peninsula keep Eastern time, the same as our offices. Gogebic, Iron, Dickinson, and Menominee counties use Central time, so subtract an hour there: an 8:00 a.m. calendar slot is 7:00 a.m. in Iron Mountain or Ironwood, and the last 8:00 p.m. Eastern opening is 7:00 p.m.",
    },
    {
      type: "p",
      text: "On the Lower Peninsula you book in Eastern time, the same hour printed on the calendar, whether you are in Detroit, Grand Rapids, or Ann Arbor. The opening call is a fit check of about half an hour, through Jane App or (609) 651-7436. It does not diagnose you, and it is not an adjustment in a Marquette office that does not exist. If you continue, the next video meeting runs about ninety minutes and covers history and goals, after which you choose six months or a year.",
    },
    {
      type: "p",
      text: "The program does not change between peninsulas. Only the booking clock does.",
    },
    {
      type: "h2",
      text: "Michigan in the CDC and Census numbers",
    },
    {
      type: "p",
      text: "All of these are statewide public figures, not anything measured in our practice.",
    },
    {
      type: "p",
      text: "Michigan adults reported an obesity rate of 36.1% on the CDC\u2019s 2024 BRFSS maps, well above New York, California, and Florida. If weight, cravings, or a slowed metabolism is your reason for calling, the [Healthy Weight & Metabolism Program](/health-optimization-programs) is the one to ask about. No one can promise you a result, and we will not try.",
    },
    {
      type: "p",
      text: "Michigan is a little older than the country. 19.6% of residents were 65 or older in the Census Bureau\u2019s 2024 ACS 1-year estimates, against 18.0% nationally. For staying strong and sharp with age, look at [Longevity & Healthy Aging](/health-optimization-programs) and [Heart Health Optimization](/health-optimization-programs). Neither is emergency care, and a Michigan physician comes first for any sudden symptoms.",
    },
    {
      type: "p",
      text: "Lyme disease is part of Michigan\u2019s picture as well. CDC\u2019s 2023 National Notifiable Diseases Surveillance System tables list 1,152 Michigan cases, 1,089 confirmed and 63 probable. A Health Optimization Program is not Lyme care, and the clinical pathway that might cover it is not listed for Michigan. If a tick bite or a long recovery is why you are calling, say so on the consult. Background reading: [chronic Lyme and functional medicine](/articles/chronic-lyme-functional-medicine), [chronic Lyme vs. mold illness](/articles/chronic-lyme-vs-mold-illness-symptoms-and-testing), and [Lyme disease solutions](/lyme-disease-solutions).",
    },
    {
      type: "p",
      text: "Michigan\u2019s answers in the CDC\u2019s 2024 Behavioral Risk Factor Surveillance System point in two directions. 26.7% of adults said they had been told they have a depressive disorder, above the 22.0% median for the states and D.C., and 13.6% had been told they have diabetes. Yet only 11.6% said they had no personal doctor or provider, the lowest share of the ten states we cover and well under the 16.1% median.",
    },
    {
      type: "p",
      text: "Most Michigan callers, then, already have a doctor. Keep that doctor involved, especially for diabetes follow-up. Depression needs a mental health clinician or your physician, not a wellness program, and in a crisis you can call or text 988.",
    },
    {
      type: "p",
      text: "[Energy Restoration](/health-optimization-programs) is open as well, for fatigue, burnout, or slow recovery, with [functional medicine and fatigue](/articles/functional-medicine-fatigue-root-causes) as background reading.",
    },
    {
      type: "h2",
      text: "Who you see, and the limits of this offer",
    },
    {
      type: "p",
      text: "Health Optimization visits are with a Doctor of Chiropractic, not an MD. Training and background are on [Meet the Doctor](/meet-the-doctor), and every program is described on the [programs page](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "People in Michigan often ask what a functional medicine doctor actually does. On this offer the answer is a structured program: intake, a ninety-minute video visit, six or twelve months of follow-up. It does not include a clinic visit, an exam, an adjustment, emergency care, or Personalized Clinical Care, and it does not replace your Michigan primary care doctor.",
    },
    {
      type: "h2",
      text: "How to start",
    },
    {
      type: "p",
      text: "Book a complimentary 30-minute consult through Jane App, or call (609) 651-7436, and convert the slot only if you live in Gogebic, Iron, Dickinson, or Menominee County. You can also [contact us](/contact-us) if you need help with the time conversion. Published states are listed on the [states hub](/states). Clinic addresses, if you ever need them, are on [Locations](/locations). In-person [family chiropractic care](/family-chiropractic-care) is only at those two offices, not in Michigan.",
    },
    {
      type: "p",
      text: "Educational information on this website is not a diagnosis or a substitute for an in-person exam. See the [medical disclaimer](/medical-disclaimer).",
    },
  ],
  faqs: [
    {
      q: "Is there a Your Health Now clinic in Detroit, Grand Rapids, or Ann Arbor?",
      a: "No. There is no YHN office on the Lower Peninsula or the Upper Peninsula. Program visits are by secure video statewide.",
    },
    {
      q: "Is the functional medicine pathway open in Michigan, or just the programs?",
      a: "Just the Health Optimization Programs for now. Personalized Clinical Care is listed in other states, and Michigan is not on that list yet.",
    },
    {
      q: "I live in the western Upper Peninsula. How do I book?",
      a: "If you live in Gogebic, Iron, Dickinson, or Menominee County, you are on Central time, one hour behind the booking calendar. Subtract an hour from the Eastern-time slot you see. The rest of Michigan, including the rest of the Upper Peninsula, stays on Eastern time and does not convert.",
    },
    {
      q: "Will a Michigan program include an adjustment?",
      a: "No. Adjustments and exams are only done in person at the New Jersey and Pennsylvania offices. Michigan visits are on video.",
    },
    {
      q: "I have questions about Lyme disease. Is this the right page?",
      a: "Probably not on its own. A Health Optimization Program is not Lyme care, and the clinical pathway is not listed for Michigan. Mention Lyme on the free consult so you are not placed in the wrong kind of care. The Lyme pages linked above are background reading.",
    },
    {
      q: "I live in Michigan, near Ohio. Which page should I use?",
      a: "If you live in Michigan, stay with this guide. If you live in Ohio, use [Health Optimization in Ohio](/health-optimization-programs/ohio).",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Michigan adult obesity 36.1%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Michigan 19.6%; United States 18.0%.`,
    },
    {
      href: CDC_NNDSS_2023_HREF,
      text: `${CDC_NNDSS_2023_LABEL}. Michigan, 2023: 1,152 reported Lyme disease cases (1,089 confirmed, 63 probable).`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Michigan, 2024 crude prevalence: ever told they have a depressive disorder 26.7% (median 22.0%); ever told they have diabetes 13.6% (median 12.0%); no personal doctor or health care provider 11.6% (median 16.1%).`,
    },
  ],
};

export default michigan;

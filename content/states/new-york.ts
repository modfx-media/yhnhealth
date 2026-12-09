import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/**
 * Final New York copy, Nov 13, 2026.
 * Dropped 404s: /articles/functional-medicine-for-busy-professionals and
 * /articles/chronic-fatigue-vs-burnout-vs-depression. The sentence now links
 * the existing fatigue article instead.
 */
/** Dec 9, 2026: shared credential and program-blurb text replaced with one link line; state-specific CDC BRFSS 2024 figures added (see Sources). */
const newYork: HoStatePage = {
  slug: "new-york",
  name: "New York",
  abbreviation: "NY",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in New York | YHN",
  metaDescription: "Health optimization telehealth in New York is a secure video visit with Dr. Lillee Chianese, from the city to Buffalo. There is no YHN clinic in the state.",
  h1: "Health Optimization Programs by Telehealth in New York",
  primaryKeyword: "health optimization telehealth in New York",
  blocks: [
    {
      type: "p",
      text: "A lot of people in New York look for a functional medicine doctor as if the only door that matters is an office in Manhattan. Your Health Now does not have a New York clinic \u2014 not in New York City, not in Westchester, not in Albany, Buffalo, Rochester, or on Long Island \u2014 and we will not pretend otherwise.",
    },
    {
      type: "p",
      text: "From New York, the option is a Health Optimization Program over secure video: a six- or twelve-month plan built around energy, hormones, metabolism, or aging well, using a functional medicine approach. It suits people who are not dealing with a major or complex illness. A free half-hour consult comes first, then a ninety-minute video intake if you continue.",
    },
    {
      type: "p",
      text: "Personalized Clinical Care, the pathway for complex or ongoing illness, is not listed for New York. New Jersey and Pennsylvania, both a short trip from the city, are on that list, and the [Functional Medicine](/functional-medicine) page names the rest. If your problem is chronic, involves several systems, or has not budged with conventional care, tell us on the consult. We will not put a New Yorker in a program just to have a New York listing.",
    },
    {
      type: "h2",
      text: "What is available in New York \u2014 and what is not",
    },
    {
      type: "p",
      text: "Available to New York residents:",
    },
    {
      type: "ul",
      items: [
        "The full set of [Health Optimization Programs](/health-optimization-programs) by secure video, whether you log in from the Bronx, Long Island, the Hudson Valley, or Rochester.",
        "A free 30-minute fit-check call, through Jane App or (609) 651-7436.",
      ],
    },
    {
      type: "p",
      text: "Not available in New York:",
    },
    {
      type: "ul",
      items: [
        "A New York office, waiting room, exam, or adjustment. Hands-on care is only at 5 W Chestnut Ave, Merchantville, NJ, and 350 N Main St #201, Chalfont, PA. Unless you plan to travel to one of them, expect video only.",
        "The functional medicine clinical pathway for complex or chronic illness. It is not listed for New York today, and it will not be offered here until the practice confirms it.",
        "A guaranteed outcome. What a program could do for you is discussed on the consult, after you have explained your situation.",
        "A broad licensing promise. Telehealth rules in New York depend on the type of provider and the service, and licensing and scope are checked before a first visit.",
      ],
    },
    {
      type: "p",
      text: "If you live in New Jersey or Pennsylvania and you want both video programs and a nearby clinic \u2014 and, in those two states, the functional medicine clinical pathway as well \u2014 use [Health Optimization in New Jersey](/health-optimization-programs/new-jersey) or [Health Optimization in Pennsylvania](/health-optimization-programs/pennsylvania).",
    },
    {
      type: "h2",
      text: "How care works from New York",
    },
    {
      type: "p",
      text: "No time conversion is needed. New York and both of our offices keep Eastern time, from Brooklyn to Buffalo.",
    },
    {
      type: "p",
      text: "The free consult is a conversation, not a diagnosis or a treatment visit. You explain why you are calling, and together you decide whether a program fits. If it does, a ninety-minute video intake follows, covering history and goals, and you choose a six-month or twelve-month plan. Supplements, if any are suggested, cost extra.",
    },
    {
      type: "p",
      text: "City or upstate, the program is the same. The only thing that would change is if you chose to travel to New Jersey or Pennsylvania for hands-on care, and most New Yorkers do not.",
    },
    {
      type: "h2",
      text: "New York by the numbers, from the CDC and the Census Bureau",
    },
    {
      type: "p",
      text: "Each figure below is a public statistic about the state as a whole, not something we measured.",
    },
    {
      type: "p",
      text: "New York\u2019s adult obesity rate was 29.5% on the CDC\u2019s 2024 BRFSS maps, close to California at 29.1%. If your goals are about weight, cravings, or a metabolism that feels slower than it used to, ask about the [Healthy Weight & Metabolism Program](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "We also hear a lot about the New York workday: long hours, a long commute, and feeling drained or foggy without one clear diagnosis. [Energy Restoration](/health-optimization-programs) and [Brain Health & Cognitive Performance](/health-optimization-programs) are the two programs people ask about for that. Read [why fatigue persists](/articles/functional-medicine-fatigue-root-causes) before the call if it sounds familiar.",
    },
    {
      type: "p",
      text: "Hormone-related complaints such as poor sleep, low libido, or changes in weight and mood are covered by the [Hormone Balance & Vitality Program](/health-optimization-programs). The [functional medicine, hormones, and thyroid](/articles/functional-medicine-hormone-thyroid) article is the matching background read.",
    },
    {
      type: "p",
      text: "Tick-borne illness is also part of New York\u2019s public-health picture, especially outside New York City. The New York State Department of Health\u2019s 2025 tickborne disease surveillance report counted 18,704 confirmed or probable Lyme disease cases in 2024 in New York State excluding New York City, with cases reported in all 57 counties outside the city, and an incidence of 164.8 per 100,000. The report notes that a 2022 change in the national surveillance case definition contributed to the higher counts, so the number should be read with that in mind. A Health Optimization Program is not a Lyme pathway. If Lyme disease or a complicated, lingering illness is why you are calling, say so on the consult. We will not stretch a proactive program to cover a kind of care that is not currently listed for New York.",
    },
    {
      type: "p",
      text: "The Census Bureau\u2019s 2024 ACS 1-year estimates put 18.9% of New York\u2019s population at age 65 or older, slightly above the U.S. figure of 18.0%. The [Longevity & Healthy Aging Program](/health-optimization-programs) remains open to New York residents who want that longer view; it is not the only program we emphasize here, because day-to-day life in this state is at least as much about energy and hormones as it is about age.",
    },
    {
      type: "p",
      text: "The CDC\u2019s 2024 Behavioral Risk Factor Surveillance System adds a few more New York numbers. 24.0% of adults said they had done no physical activity or exercise outside work in the past month, above the 21.8% median for the states and D.C. On the other hand, 81.5% had a routine checkup within the past year, higher than the 79.2% median, and only 13.5% said they had no personal doctor or provider, against a 16.1% median.",
    },
    {
      type: "p",
      text: "So most New Yorkers who call us already have a doctor and see that doctor every year. A program should fit around that care, not compete with it. Keep your New York doctor informed about anything you start with us.",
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
      text: "Two questions come up often from people in New York: whether functional medicine doctors go to medical school, and whether a \u201cfunctional doctor\u201d can prescribe medication. Training is the credential list above, not a medical-school degree we do not have. Prescribing authority is a scope-of-practice question; it is not something we will claim or hint at. If it matters to your case, ask on the consult, where licensing and scope are confirmed.",
    },
    {
      type: "h2",
      text: "How to start",
    },
    {
      type: "p",
      text: "Book a complimentary 30-minute consult through Jane App, or call (609) 651-7436. Published states are listed on the [states hub](/states). If you want to read about the clinics even though they are not in New York, see [Locations](/locations).",
    },
    {
      type: "p",
      text: "Educational information on this website is not a diagnosis or a substitute for an in-person exam. See the [medical disclaimer](/medical-disclaimer).",
    },
  ],
  faqs: [
    {
      q: "Can New Yorkers get functional medicine telehealth, or only the programs?",
      a: "Only the Health Optimization Programs are listed for New York right now. Personalized Clinical Care, the pathway for complex or ongoing illness, is offered in other states and not here. The free consult is where we keep those two apart.",
    },
    {
      q: "Is there a Your Health Now office in New York City?",
      a: "No. There is no YHN clinic anywhere in New York. The two physical offices are in Merchantville, New Jersey, and Chalfont, Pennsylvania.",
    },
    {
      q: "I live in New York City. Is the program any different from upstate?",
      a: "No. The program is by secure video statewide. New York City, Long Island, and upstate residents use the same consult and the same 90-minute visit. The booking calendar is Eastern time for the entire state.",
    },
    {
      q: "Can Dr. Lillee prescribe medication in New York?",
      a: "We do not make prescribing claims. Licensing and scope of practice are confirmed before a first visit. If prescribing is part of what you need, ask that question on the consult rather than assuming it from a title.",
    },
    {
      q: "Do functional medicine doctors go to medical school?",
      a: "Not always. Health Optimization visits are with a Doctor of Chiropractic, not an MD. Training details are on [Meet the Doctor](/meet-the-doctor).",
    },
    {
      q: "Is an adjustment part of a New York program?",
      a: "No. Adjustments and exams happen in person at the New Jersey and Pennsylvania offices only. New York program visits are on video.",
    },
    {
      q: "What if my case turns out to be more than a program can handle?",
      a: "We will say so on the consult. For a New Yorker the better next step may be a local specialist or your own doctor, not a program pushed beyond what it is for.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. New York adult obesity 29.5%; California 29.1% and Florida 29.6% on the same table.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. New York 18.9%; United States 18.0%.`,
    },
    {"text": "Lyme disease, New York State excluding New York City, 2024: 18,704 confirmed or probable cases; incidence 164.8 per 100,000; cases in all 57 counties outside New York City. New York State Department of Health, Tickborne Disease Surveillance Report 2025. The report notes that the 2022 national case-definition change contributed to higher counts."},
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. New York, 2024 crude prevalence: no leisure-time physical activity 24.0% (median 21.8%); routine checkup within the past year 81.5% (median 79.2%); no personal doctor or health care provider 13.5% (median 16.1%).`,
    },
  ],
};

export default newYork;

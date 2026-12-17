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

/** Batch 3 draft, Dec 17, 2026. Drafted with Strata Qwen4-35B-A3B, then trimmed and fact-checked. Not for publication before Jan 4, 2027. */
const massachusetts: HoStatePage = {
  slug: "massachusetts",
  name: "Massachusetts",
  abbreviation: "MA",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Massachusetts | YHN",
  metaDescription:
    "Massachusetts residents can start a Health Optimization Program by video with Dr. Lillee Chianese. There is no YHN clinic in Boston, Worcester, or on the Cape.",
  h1: "Health Optimization Programs by Telehealth in Massachusetts",
  primaryKeyword: "health optimization telehealth in Massachusetts",
  blocks: [
    {
      type: "p",
      text: "From the Berkshires in the west to Boston on the coast, and from Lowell in the north down to Cape Cod and the Islands, Massachusetts covers a lot of ground for a small state. Your Health Now has no office anywhere in it. Residents can still start a [Health Optimization Program](/health-optimization-programs), because those programs run by secure video.",
    },
    {
      type: "p",
      text: "A program is a structured pathway of six or twelve months aimed at proactive goals: energy, hormones, weight and metabolism, longevity, heart health, and brain health. Dr. Lillee Chianese leads them. She is a chiropractic physician (DC, ART, CPSC, NRCME), not an MD, and the practice is not a naturopathic clinic.",
    },
    {
      type: "p",
      text: "Massachusetts is not among the places where Personalized Clinical Care is listed. That functional medicine telehealth pathway, led by Dr. Chris Chianese, is offered in New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C.",
    },
    {
      type: "h2",
      text: "Boston, Worcester, Springfield, and the Cape: care without a local office",
    },
    {
      type: "p",
      text: "Where you live in Massachusetts does not change the program. Someone in downtown Boston and someone on outer Cape Cod join the same video visits with the same clinician. What video cannot provide is hands-on care. Physical exams and chiropractic adjustments take place only at our clinics, 5 W Chestnut Ave, Merchantville, NJ 08109, and 350 N Main St #201, Chalfont, PA 18914.",
    },
    {
      type: "p",
      text: "Telehealth rules vary by state and by provider type, so licensing and scope of practice are confirmed before a first visit.",
    },
    {
      type: "h2",
      text: "What a Health Optimization Program covers for Massachusetts residents",
    },
    {
      type: "p",
      text: "Four of the programs:",
    },
    {
      type: "ul",
      items: [
        "[Energy Restoration](/health-optimization-programs), for low energy and fatigue.",
        "[Hormone Balance & Vitality](/health-optimization-programs).",
        "[Brain Health & Cognitive Performance](/health-optimization-programs).",
        "[Longevity & Healthy Aging](/health-optimization-programs).",
      ],
    },
    {
      type: "p",
      text: "Everything begins with a complimentary 30-minute consult, booked on Jane App or by phone at (609) 651-7436. It is a conversation about fit, not a diagnosis. If it makes sense to continue, the next step is a 90-minute video visit for intake and goal setting, where you choose six or twelve months.",
    },
    {
      type: "p",
      text: "Your own primary care doctor stays in charge of your medical care. Urgent symptoms need a local physician or the ER, and anyone in a mental health crisis can call or text 988.",
    },
    {
      type: "h2",
      text: "Eastern time, same as the clinics",
    },
    {
      type: "p",
      text: "The whole state keeps Eastern time, matching both clinics and the booking calendar. Whether you are in Pittsfield or Provincetown, the hour on the calendar is your hour.",
    },
    {
      type: "h2",
      text: "Ticks, Lyme disease, and what a program is not",
    },
    {
      type: "p",
      text: "Lyme disease is common in Massachusetts, which CDC lists as a high-incidence jurisdiction. Its national surveillance tables for 2023 record 9,715 Lyme disease cases reported from the state.",
    },
    {
      type: "p",
      text: "A Health Optimization Program is not Lyme treatment. Anyone diagnosed with Lyme, worried about a tick-borne illness, or troubled by symptoms after a bite should see a local physician. Two places to read more are [Lyme disease solutions](/lyme-disease-solutions) and the article [on chronic Lyme](/articles/chronic-lyme-functional-medicine).",
    },
    {
      type: "h2",
      text: "Massachusetts health figures",
    },
    {
      type: "p",
      text: "On weight, Massachusetts sits toward the lower end of the states. The CDC’s 2024 obesity table shows 27.0% of Massachusetts adults in the obesity range.",
    },
    {
      type: "p",
      text: "By age, the state is close to the national picture but slightly older: 18.7% of residents were 65 or older in the Census Bureau’s 2024 American Community Survey, against 18.0% for the United States.",
    },
    {
      type: "p",
      text: "Three further results from the CDC’s 2024 Behavioral Risk Factor Surveillance System are below their medians. Doctor-diagnosed diabetes: 9.6% of Massachusetts adults, against a 12.0% median for states and D.C. No physical activity outside work in the past month: 18.8%, against 21.8%. Fair or poor self-rated health: 14.8%, against 18.6%.",
    },
    {
      type: "p",
      text: "State figures are averages across millions of people, not predictions about you. If diabetes is part of your health picture, your own physician manages it.",
    },
    {
      type: "h2",
      text: "Questions Massachusetts residents ask",
    },
    {
      type: "p",
      text: "New York lies to the west and has a published guide, [Health Optimization in New York](/health-optimization-programs/new-york), written for people who live there. Other guides appear on the [states hub](/states), and Dr. Lillee’s background is on [Meet the Doctor](/meet-the-doctor).",
    },
    {
      type: "h2",
      text:
        "Getting ready for your consult in Massachusetts",
    },
    {
      type: "p",
      text:
        "Before the call, jot down the goals you care about most, any diagnoses you have, and whether a tick bite or Lyme disease is part of your history. If Lyme is the concern, the consult can help you see that a program is not the right tool and that a local physician should be involved.",
    },
    {
      type: "p",
      text:
        "Winters in western Massachusetts and summers on the Cape bring different routines, so choose a slot you can keep consistently. Since the state shares Eastern time with the calendar, the time you pick is the time you keep.",
    },
    {
      type: "p",
      text:
        "Residents who split time between Massachusetts and another state should mention where they actually live, because which pathways are open depends on the state of residence.",
    },
    {
      type: "h2",
      text: "How to begin",
    },
    {
      type: "p",
      text: "Reserve the free consult through Jane App or at (609) 651-7436. For anything other than booking, [contact us](/contact-us). Please read the [medical disclaimer](/medical-disclaimer): information on this website is educational, not a diagnosis, and not a substitute for an in-person exam.",
    },
  ],
  faqs: [
    {
      q: "Is there a Your Health Now clinic in Massachusetts?",
      a: "No. The two physical clinics are in Merchantville, New Jersey, and Chalfont, Pennsylvania. There is no location in Boston, Cambridge, Worcester, Springfield, Lowell, or anywhere else in Massachusetts.",
    },
    {
      q: "Can I join a Health Optimization Program by video from Massachusetts?",
      a: "Yes. The programs are delivered by secure video and are open to residents of every U.S. state, including Massachusetts.",
    },
    {
      q: "Is Personalized Clinical Care available in Massachusetts?",
      a: "Not currently. It is listed only for New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C.",
    },
    {
      q: "Does a Health Optimization Program treat Lyme disease?",
      a: "No. If you have been diagnosed with or suspect Lyme disease, see a local physician.",
    },
    {
      q: "Do I need to convert time zones when booking from Massachusetts?",
      a: "No. Massachusetts is on Eastern time, the same as the booking calendar.",
    },
    {
      q: "What is the first step?",
      a: "Reserve the complimentary 30-minute consult through Jane App or by calling (609) 651-7436. If you continue, a 90-minute video visit comes next.",
    },
    {
      q: "Does the program replace my primary care doctor?",
      a: "No. It works alongside your existing care. For urgent symptoms, see a local physician or go to the ER.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Massachusetts adult obesity 27.0%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Massachusetts 18.7%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Massachusetts, 2024 crude prevalence: ever told they have diabetes 9.6% (median 12.0%); no leisure-time physical activity 18.8% (median 21.8%); fair or poor health 14.8% (median 18.6%).`,
    },
    {
      href: CDC_NNDSS_2023_HREF,
      text: `${CDC_NNDSS_2023_LABEL}. Massachusetts, 2023: 9,715 reported Lyme disease cases; Massachusetts is a high-incidence Lyme jurisdiction.`,
    },
  ],
};

export default massachusetts;

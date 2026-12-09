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

/** Final Ohio copy, Nov 13, 2026. Copy kept as written. */
/** Dec 9, 2026: shared credential and program-blurb text replaced with one link line; state-specific CDC BRFSS 2024 figures added (see Sources). */
const ohio: HoStatePage = {
  slug: "ohio",
  name: "Ohio",
  abbreviation: "OH",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Ohio | YHN",
  metaDescription: "Ohio residents can start a Health Optimization Program by video with Dr. Lillee Chianese. There is no YHN clinic in Ohio, including Columbus and Cleveland.",
  h1: "Health Optimization Programs by Telehealth in Ohio",
  primaryKeyword: "health optimization telehealth in Ohio",
  blocks: [
    {
      type: "p",
      text: "Ohio has three large metros that people often treat as if they were three different health systems \u2014 Columbus, Cleveland, and Cincinnati \u2014 and none of them has a Your Health Now clinic. There is no office in Toledo, Dayton, or Akron either. We will not invent one.",
    },
    {
      type: "p",
      text: "From Lake Erie to the Ohio River, an Ohio resident can start a Health Optimization Program on video. It is for people who want a plan for energy, hormones, weight, or aging, and who are not looking for a work-up of a complicated illness. A short fit-check call comes first. After that there is a ninety-minute video meeting, and then you choose between six months and a full year.",
    },
    {
      type: "p",
      text: "Personalized Clinical Care, the pathway for complex or ongoing illness, is not listed for Ohio. Pennsylvania next door is on the [Functional Medicine](/functional-medicine) list and has an office in Chalfont, but those pages are for Pennsylvania residents, and a Youngstown or Toledo address does not change that. Pennsylvanians should use [Health Optimization in Pennsylvania](/health-optimization-programs/pennsylvania) or [Functional Medicine Telehealth in Pennsylvania](/functional-medicine/pennsylvania). Michigan residents have [Health Optimization in Michigan](/health-optimization-programs/michigan).",
    },
    {
      type: "p",
      text: "Columbus, Cleveland, and Cincinnati are the three cities Ohio residents name first, and they are not interchangeable drives. None of them has a Your Health Now office, and neither do Toledo, Dayton, or Akron. A Columbus patient and a Cleveland patient get the same video visit with Dr. Lillee. The program does not split by metro.",
    },
    {
      type: "p",
      text: "People who live anywhere in Ohio sometimes ask for a list of major healthcare companies in the state, or how a naturopath differs from a functional medicine doctor. We will not publish a directory of Ohio health systems. Your Health Now is not a naturopathic clinic. Telehealth for these programs is with Dr. Lillee.",
    },
    {
      type: "h2",
      text: "What is open in Ohio \u2014 and what is not",
    },
    {
      type: "p",
      text: "Open to Ohio residents:",
    },
    {
      type: "ul",
      items: [
        "Each [Health Optimization Program](/health-optimization-programs) on secure video, from Toledo and Akron to Dayton and Athens.",
        "A free half-hour consult to check fit, through Jane App or (609) 651-7436.",
      ],
    },
    {
      type: "p",
      text: "Not offered in Ohio:",
    },
    {
      type: "ul",
      items: [
        "No office in the Short North, on Public Square, in Over-the-Rhine, or in Toledo, Dayton, or Akron. Hands-on exams and adjustments happen in Merchantville, New Jersey (5 W Chestnut Ave) or Chalfont, Pennsylvania (350 N Main St #201). Cincinnati is not a short hop to Chalfont, and Cleveland is not a commute to Merchantville. The program is finished on video.",
        "Personalized Clinical Care is not listed for Ohio. Pennsylvania, next door, is on that list and has its own pages. Living in Youngstown or along the Ohio River does not make you a Pennsylvania patient.",
        "Nothing here claims a license for every Ohio service. The practice confirms scope for your county before a first appointment.",
      ],
    },
    {
      type: "h2",
      text: "How care works from Ohio",
    },
    {
      type: "p",
      text: "All of Ohio is on Eastern time, like our offices, so you never convert, whether you are in Cincinnati, Cleveland, or near the Indiana or West Virginia line.",
    },
    {
      type: "p",
      text: "Ohio stays on Eastern time from Cincinnati to Ashtabula, so the hour you see is the hour you keep. Book the fit-check through Jane App or (609) 651-7436 at a time you can sit privately, including after a commute on 71 or 77. That call does not diagnose you and does not sign you up for a year. If you continue, the ninety-minute video meeting is where history and goals are set, and where you pick six months or twelve.",
    },
    {
      type: "p",
      text: "There is no separate Columbus, Cleveland, or Cincinnati version of the program. The distance from Cincinnati to Chalfont, or from Cleveland to Merchantville, is not a short drive, and it is not required. The work is designed to be finished by video.",
    },
    {
      type: "h2",
      text: "Ohio\u2019s health numbers, and how they shape this guide",
    },
    {
      type: "p",
      text: "These come from the CDC and the Census Bureau and describe Ohio as a whole, not our patients.",
    },
    {
      type: "p",
      text: "Ohio\u2019s 36.9% adult obesity rate on the CDC\u2019s 2024 BRFSS maps is the highest of the ten states we cover, a little above Michigan at 36.1%. That is why the [Healthy Weight & Metabolism Program](/health-optimization-programs) comes first on this page. It is aimed at weight gain, trouble losing weight, cravings, and low energy. It does not treat a diagnosis, and results are not promised.",
    },
    {
      type: "p",
      text: "Ohio is slightly older than the U.S. as a whole. The Census Bureau\u2019s 2024 ACS 1-year estimates put 19.1% of Ohioans at 65 or older, compared with 18.0% nationally. For people who want to stay capable later in life, [Longevity & Healthy Aging](/health-optimization-programs) and [Heart Health Optimization](/health-optimization-programs) are the programs to ask about. Urgent symptoms go to an Ohio physician or the ER, not to a video program.",
    },
    {
      type: "p",
      text: "Tick-borne illness shows up in Ohio\u2019s data too. CDC\u2019s 2023 National Notifiable Diseases Surveillance System tables count 1,307 Ohio Lyme disease cases, 940 confirmed and 367 probable. We do not offer Lyme care in Ohio: a Health Optimization Program is not built for it, and the clinical pathway is not listed here. If that is your situation, tell us on the consult. For background, see the [Lyme disease solutions](/lyme-disease-solutions) page and two articles, one [on chronic Lyme](/articles/chronic-lyme-functional-medicine) and one [comparing Lyme and mold illness](/articles/chronic-lyme-vs-mold-illness-symptoms-and-testing).",
    },
    {
      type: "p",
      text: "In the CDC\u2019s 2024 Behavioral Risk Factor Surveillance System, 13.1% of Ohio adults said a doctor had told them they have diabetes, above the 12.0% median for the states and D.C. 22.2% reported no physical activity outside work in the past month, and 26.6% said they had been told they have a depressive disorder, compared with a 22.0% median.",
    },
    {
      type: "p",
      text: "Diabetes care and depression care both belong with your Ohio doctor or a licensed mental health clinician. A Health Optimization Program is about proactive goals and does not manage either condition. In a mental health crisis, call or text 988.",
    },
    {
      type: "p",
      text: "Ohioans can also choose [Energy Restoration](/health-optimization-programs) or [Hormone Balance & Vitality](/health-optimization-programs). Two reads before the call: [the fatigue article](/articles/functional-medicine-fatigue-root-causes) and [how functional and conventional care compare](/articles/functional-medicine-vs-conventional).",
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
      text: "A program does not replace your Ohio primary care doctor, and the clinician is not a naturopathic physician.",
    },
    {
      type: "p",
      text: "When a consult shows a case is bigger than a program, the better next step for an Ohioan is usually local care, and we will say so.",
    },
    {
      type: "h2",
      text: "How to start",
    },
    {
      type: "p",
      text: "Book a complimentary 30-minute consult through Jane App, or call (609) 651-7436. You do not convert the time. You can also [contact us](/contact-us) if you have a question that is not the consult itself. Published states are listed on the [states hub](/states). Clinic addresses, if you ever need them, are on [Locations](/locations). In-person [family chiropractic care](/family-chiropractic-care) is only at those two offices, not in Ohio.",
    },
    {
      type: "p",
      text: "Educational information on this website is not a diagnosis or a substitute for an in-person exam. See the [medical disclaimer](/medical-disclaimer).",
    },
  ],
  faqs: [
    {
      q: "Do you have a clinic in Columbus, Cleveland, or Cincinnati?",
      a: "No. There is no office in Ohio at all. Ohioans do the program on secure video, and the two physical offices are in Merchantville, New Jersey, and Chalfont, Pennsylvania.",
    },
    {
      q: "Can Ohioans use the functional medicine pathway, or only the programs?",
      a: "Only the Health Optimization Programs right now. Personalized Clinical Care is listed in other states, including Pennsylvania, but not in Ohio.",
    },
    {
      q: "I live in eastern Ohio, near Pennsylvania. Can I use the Chalfont clinic or the Pennsylvania functional medicine page?",
      a: "Those pages are for Pennsylvania residents. If you live in Ohio, this Health Optimization page is the offer currently listed for you. If you live in Pennsylvania, use [Health Optimization in Pennsylvania](/health-optimization-programs/pennsylvania) or [Functional Medicine Telehealth in Pennsylvania](/functional-medicine/pennsylvania).",
    },
    {
      q: "Do I need to change the time when I book from Ohio?",
      a: "No. The calendar is Eastern and so is all of Ohio, so 7:30 a.m. on the calendar is 7:30 a.m. where you are.",
    },
    {
      q: "Is an adjustment part of an Ohio program?",
      a: "No. Exams and adjustments are in person only, in New Jersey and Pennsylvania. Ohio program visits are on video.",
    },
    {
      q: "I think I have Lyme disease. Should I book a program?",
      a: "Not as a substitute for Lyme care. A Health Optimization Program does not treat Lyme, and the clinical pathway is not listed for Ohio. Say why you are calling on the free consult so you are pointed to the right kind of care.",
    },
    {
      q: "Is the program different in Columbus than it is in Cleveland or Cincinnati?",
      a: "No. Care is statewide. Patients in Columbus, Cleveland, and Cincinnati are seen by telehealth, the same as patients in Toledo, Dayton, and Akron.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Ohio adult obesity 36.9%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Ohio 19.1%; United States 18.0%.`,
    },
    {
      href: CDC_NNDSS_2023_HREF,
      text: `${CDC_NNDSS_2023_LABEL}. Ohio, 2023: 1,307 reported Lyme disease cases (940 confirmed, 367 probable).`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Ohio, 2024 crude prevalence: ever told they have diabetes 13.1% (median 12.0%); no leisure-time physical activity 22.2% (median 21.8%); ever told they have a depressive disorder 26.6% (median 22.0%).`,
    },
  ],
};

export default ohio;

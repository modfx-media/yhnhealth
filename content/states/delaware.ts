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
const delaware: HoStatePage = {
  slug: "delaware",
  name: "Delaware",
  abbreviation: "DE",
  presence: "fm-telehealth",
  title: "Health Optimization Telehealth in Delaware | YHN",
  metaDescription:
    "Delaware residents can start a Health Optimization Program by video with Dr. Lillee, or use our existing functional medicine telehealth page for Delaware.",
  h1: "Health Optimization Programs by Telehealth in Delaware",
  primaryKeyword: "health optimization telehealth in Delaware",
  blocks: [
    {
      type: "p",
      text: "Delaware is a small state with close neighbors: Pennsylvania to the north and west, Maryland to the south and west, and New Jersey across the Delaware River and Bay. It shares Eastern time with both of our clinics. It is also one of the nine places where Your Health Now offers Personalized Clinical Care, the functional medicine telehealth pathway with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, which already has a page of its own: [Functional Medicine Telehealth in Delaware](/functional-medicine/delaware).",
    },
    {
      type: "p",
      text: "The page you are reading covers the other pathway, the [Health Optimization Programs](/health-optimization-programs) with Dr. Lillee Chianese. These are structured plans of six or twelve months for people who want a proactive approach to energy, hormones, weight and metabolism, longevity, heart health, or brain health. In Delaware both pathways happen by video. There is no Your Health Now clinic in Wilmington, Dover, Newark, or the beach towns.",
    },
    {
      type: "h2",
      text: "Programs plus functional medicine telehealth in Delaware",
    },
    {
      type: "p",
      text: "Either pathway begins with a complimentary 30-minute consult, arranged through Jane App or at (609) 651-7436. The consult checks fit; it does not diagnose. It is also where you decide which pathway, if either, suits you. Going ahead with a program leads to a 90-minute video visit for intake and goal setting, plus the choice of six or twelve months.",
    },
    {
      type: "h2",
      text: "Which pathway fits: proactive goals or complex illness",
    },
    {
      type: "p",
      text: "Think of the two as different tools. A Health Optimization Program gives structure to goals such as energy, weight, hormones, or healthy aging. Personalized Clinical Care is aimed at people with ongoing symptoms, a complicated history, or problems that have not resolved with standard care. When the line is not clear, ask during the consult.",
    },
    {
      type: "h2",
      text: "Delaware is on Eastern time",
    },
    {
      type: "p",
      text: "No conversion is needed. Delaware, Merchantville, and Chalfont all keep Eastern time, so a 10:00 a.m. booking is 10:00 a.m. in Wilmington or Dover.",
    },
    {
      type: "h2",
      text: "An older population: what the Census and CDC figures say",
    },
    {
      type: "p",
      text: "Delaware’s population is older than the nation’s. More than one in five residents, 21.7%, were 65 or older in the Census Bureau’s 2024 American Community Survey, compared with 18.0% of Americans. For staying capable later in life, [Longevity & Healthy Aging](/health-optimization-programs) and [Heart Health Optimization](/health-optimization-programs) are worth asking about.",
    },
    {
      type: "p",
      text: "Weight stands out too. Delaware’s adult obesity prevalence was 36.6% on the CDC’s 2024 state table. Residents working on weight or metabolism can raise the [Healthy Weight & Metabolism Program](/health-optimization-programs) on the consult.",
    },
    {
      type: "p",
      text: "The CDC’s 2024 Behavioral Risk Factor Surveillance System adds context. Doctor-diagnosed diabetes was reported by 13.2% of Delaware adults, above the 12.0% median for states and D.C. No physical activity outside work in the past month was reported by 25.2%, against 21.8%. Arthritis diagnosed by a doctor was reported by 30.8%, against 27.3%.",
    },
    {
      type: "p",
      text: "These numbers describe Delaware as a whole. Diabetes and arthritis are managed by your own physician, not by a program.",
    },
    {
      type: "p",
      text: "Delaware is also a high-incidence jurisdiction for Lyme disease. The CDC’s national surveillance tables for 2023 list 349 Lyme disease cases from the state. A Health Optimization Program does not treat Lyme disease, so anyone dealing with it should see a local physician. Background is on [Lyme disease solutions](/lyme-disease-solutions).",
    },
    {
      type: "h2",
      text: "Nearby clinics in New Jersey and Pennsylvania",
    },
    {
      type: "p",
      text: "Hands-on care is available, just not inside Delaware. In-person exams and chiropractic adjustments happen only at 5 W Chestnut Ave, Merchantville, NJ 08109, and 350 N Main St #201, Chalfont, PA 18914. Both clinics are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. Merchantville is the nearer of the two for most Delaware residents, while Chalfont lies farther north in Bucks County. A visit there is optional and booked separately.",
    },
    {
      type: "p",
      text: "Two neighboring states already have guides: [Health Optimization in Pennsylvania](/health-optimization-programs/pennsylvania) and [Health Optimization in New Jersey](/health-optimization-programs/new-jersey). Each is written for residents of that state.",
    },
    {
      type: "h2",
      text:
        "Questions worth bringing to a Delaware consult",
    },
    {
      type: "ul",
      items: [
        "Which pathway fits my goals: a Health Optimization Program or Personalized Clinical Care?",
        "Would a six-month or a twelve-month pathway make more sense for me?",
        "If I ever want an in-person exam, which clinic should I consider?",
      ],
    },
    {
      type: "p",
      text:
        "Having these ready keeps the half-hour focused. Because Delaware shares Eastern time with the calendar, you can choose any posted slot without converting it.",
    },
    {
      type: "h2",
      text: "First steps",
    },
    {
      type: "p",
      text: "Start with the complimentary consult on Jane App or at (609) 651-7436. Licensing and scope are confirmed before any first visit, since telehealth rules differ by state and by provider type.",
    },
    {
      type: "p",
      text: "Keep your primary care physician involved. If symptoms are urgent, go to a local physician or the ER, and if you are in a mental health crisis, call or text 988. The [states hub](/states) lists all published guides, and the [medical disclaimer](/medical-disclaimer) explains that website information is educational only.",
    },
  ],
  faqs: [
    {
      q: "Is there a Your Health Now clinic in Delaware?",
      a: "No. There is no office in Wilmington, Dover, Newark, or the beach towns. Both telehealth pathways are open to Delaware residents by video.",
    },
    {
      q: "Can Delaware residents use both pathways?",
      a: "Yes. Delaware is one of the nine places where Personalized Clinical Care is offered, on [Functional Medicine Telehealth in Delaware](/functional-medicine/delaware), and the Health Optimization Programs are open to residents of every state.",
    },
    {
      q: "Do I need to travel to New Jersey or Pennsylvania for video visits?",
      a: "No. Video visits happen from wherever you are in Delaware. In-person visits at Merchantville or Chalfont are optional and booked separately.",
    },
    {
      q: "Which clinic is closer if I want to be seen in person?",
      a: "Merchantville, NJ is the nearer clinic for most Delaware residents. Chalfont, PA is farther north in Bucks County.",
    },
    {
      q: "Does a Health Optimization Program treat Lyme disease?",
      a: "No. A Health Optimization Program does not treat Lyme disease. If you have Lyme, see a local physician.",
    },
    {
      q: "Do I need to convert time zones when booking from Delaware?",
      a: "No. Delaware is on Eastern time, the same as the booking calendar.",
    },
    {
      q: "Does a program replace my primary care doctor?",
      a: "No. A program works alongside your existing care. For urgent symptoms, go to a local physician or the ER.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Delaware adult obesity 36.6%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Delaware 21.7%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Delaware, 2024 crude prevalence: ever told they have diabetes 13.2% (median 12.0%); no leisure-time physical activity 25.2% (median 21.8%); ever told they have arthritis 30.8% (median 27.3%).`,
    },
    {
      href: CDC_NNDSS_2023_HREF,
      text: `${CDC_NNDSS_2023_LABEL}. Delaware, 2023: 349 reported Lyme disease cases. Delaware is listed among the high-incidence Lyme jurisdictions.`,
    },
  ],
};

export default delaware;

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
const northCarolina: HoStatePage = {
  slug: "north-carolina",
  name: "North Carolina",
  abbreviation: "NC",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in North Carolina | YHN",
  metaDescription:
    "North Carolina residents can start a Health Optimization Program by video with Dr. Lillee Chianese, on Eastern time. There is no YHN clinic in Charlotte, Raleigh, or Asheville.",
  h1: "Health Optimization Programs by Telehealth in North Carolina",
  primaryKeyword: "health optimization telehealth in North Carolina",
  blocks: [
    {
      type: "p",
      text: "North Carolina runs from west to east: the Blue Ridge and Great Smoky mountains in the west, through the Piedmont cities of Charlotte, Raleigh, Durham, Greensboro, and Winston-Salem, all the way to Wilmington and the Outer Banks on the Atlantic coast. The whole state sits on Eastern time — the same clock as both Your Health Now clinics and the booking calendar — so scheduling a video visit requires no time-zone math.",
    },
    {
      type: "p",
      text: "For someone in Asheville, Raleigh, or Wilmington, that means a Health Optimization Program can start without a drive to New Jersey or Pennsylvania. Your Health Now has no office anywhere in North Carolina, so the consult and every program visit happen by secure video.",
    },
    {
      type: "h2",
      text: "Mountains, Piedmont, and coast: one program by video",
    },
    {
      type: "p",
      text: "Whether you are in the mountains around Asheville, one of the Piedmont cities, or on a barrier island, a video visit reaches you the same way. Dr. Lillee Chianese, DC, ART, CPSC, NRCME leads the program visits. She is a Doctor of Chiropractic, not an MD, and YHN is not a naturopathic clinic.",
    },
    {
      type: "p",
      text: "Each program runs for six months or a year and is organized around goals you choose, such as steadier energy, weight and metabolism, hormones, heart health, brain health, or aging well. You can see the full list of program names at [health optimization programs](/health-optimization-programs).",
    },
    {
      type: "h2",
      text: "What North Carolina residents can book, and what stays in New Jersey and Pennsylvania",
    },
    {
      type: "p",
      text: "North Carolinians can enroll in any Health Optimization Program by video. Two things are not available to them from YHN: Personalized Clinical Care, the functional medicine telehealth pathway with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, which is offered only in New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C.; and local in-person exams or chiropractic adjustments, which happen only at the Merchantville and Chalfont clinics.",
    },
    {
      type: "p",
      text: "If you want to understand how functional medicine telehealth works in states where it is offered, the [functional medicine overview](/functional-medicine) page explains the service. For North Carolina patients who need an in-person exam or adjustment, travel to Merchantville or Chalfont would be required — both clinics are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern.",
    },
    {
      type: "h2",
      text: "North Carolina health figures from CDC and Census",
    },
    {
      type: "p",
      text: "These numbers describe North Carolinians as a whole, not YHN patients. Sources: the CDC Behavioral Risk Factor Surveillance System (BRFSS) 2024 and the U.S. Census Bureau American Community Survey (ACS) 2024 one-year estimates.",
    },
    {
      type: "ul",
      items: [
        "13.2% of North Carolina adults reported being told by a doctor that they have diabetes, compared with a median of 12.0% for all states and D.C.",
        "34.5% of North Carolina adults have obesity (median for states and D.C. 34.2%).",
        "20.2% reported no physical activity in the past month (median 21.8%).",
        "17.6% described their health as fair or poor (median 18.6%).",
        "28.0% had been told they have arthritis (median 27.3%).",
        "17.9% of residents are age 65 or older, nearly identical to the national figure of 18.0%.",
      ],
    },
    {
      type: "p",
      text: "North Carolina sits near the middle of the states on most of these measures: a little higher on diabetes, a little lower on inactivity and fair or poor health. They are background about the state, not a prediction about any one person.",
    },
    {
      type: "h2",
      text: "Booking on Eastern time from Charlotte, Raleigh, or the coast",
    },
    {
      type: "p",
      text: "With the whole state on Eastern time, the time printed on the booking calendar is the time on your own clock, from the coast to the mountains. You book through Jane App or by calling (609) 651-7436.",
    },
    {
      type: "p",
      text: "The first step is a free 30-minute call to see whether a program fits; it is not a diagnosis. If you go ahead, a 90-minute video visit follows, where intake, goals, and the choice between six and twelve months are handled. Licensing and scope are confirmed before your first visit; telehealth rules vary by state and provider type.",
    },
    {
      type: "h2",
      text: "Who leads the visits",
    },
    {
      type: "p",
      text: "Dr. Lillee Chianese, DC, ART, CPSC, NRCME leads every health optimization program visit for North Carolina residents. She is a Doctor of Chiropractic (Sherman College, summa cum laude), Webster Technique Certified, an Elite Provider in Active Release Technique (ART), an instructor for the Certification in Patient-Specific Chiropractic (CPSC), and a Nationally Registered Certified Medical Examiner (NRCME). You can read more about her background on the [meet the doctor](/meet-the-doctor) page.",
    },
    {
      type: "p",
      text: "Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP leads Personalized Clinical Care, which is not offered in North Carolina. A North Carolinian who needs care for a complex or ongoing illness should keep working with a local physician or specialist.",
    },
    {
      type: "h2",
      text: "Getting ready for your consult in North Carolina",
    },
    {
      type: "p",
      text: "Before the call, write down the one or two goals you care about most, such as energy, weight, or heart health. Choose a quiet place with a steady internet connection for the video visits. Keep your primary care doctor informed, since the program works alongside that care.",
    },
    {
      type: "p",
      text: "Nothing on the YHN website is a diagnosis or a substitute for an in-person exam. The free call is only there to decide on fit, and you are not obligated to continue.",
    },
  ],
  faqs: [
    {
      q: "Is there a Your Health Now clinic in North Carolina?",
      a: "No. Your Health Now's only offices are in Merchantville, New Jersey, and Chalfont, Pennsylvania. Charlotte, Raleigh, Durham, Greensboro, Asheville, and Wilmington have no YHN office, and program visits for North Carolina residents are by secure video.",
    },
    {
      q: "Is Personalized Clinical Care available to North Carolina residents?",
      a: "No. Dr. Chris Chianese offers that functional medicine telehealth pathway only to residents of New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. North Carolina residents can still book a Health Optimization Program.",
    },
    {
      q: "North Carolina is on Eastern time — do I need to convert for appointments?",
      a: "No conversion is needed. North Carolina, both clinics, and the booking calendar all use Eastern time, so a 2:00 p.m. slot is 2:00 p.m. in Charlotte and on the Outer Banks.",
    },
    {
      q: "What happens during the complimentary 30-minute consult?",
      a: "It is a free conversation with Dr. Lillee about your goals and whether a program suits them. It is not a diagnosis. People who continue then have a 90-minute video visit for intake and goal setting.",
    },
    {
      q: "Can I get an in-person chiropractic adjustment without traveling?",
      a: "Not from YHN while you live in North Carolina. Hands-on exams and adjustments are done only at the Merchantville, NJ and Chalfont, PA offices, which are open weekdays from 7:30 a.m. to 8:00 p.m. Eastern.",
    },
    {
      q: "Does the health optimization program replace my primary care doctor?",
      a: "No. Keep seeing your own doctor. Use a local physician or the ER for urgent symptoms, and call or text 988 in a mental health crisis.",
    },
    {
      q: "Which programs can North Carolina residents choose from?",
      a: "All six: Healthy Weight & Metabolism, Longevity & Healthy Aging, Heart Health Optimization, Energy Restoration, Hormone Balance & Vitality, and Brain Health & Cognitive Performance. Each runs for six months or a year, and the length is chosen at the 90-minute intake visit.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. North Carolina adult obesity 34.5%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. North Carolina 17.9%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. North Carolina, 2024 crude prevalence: ever told they have diabetes 13.2% (median 12.0%); no leisure-time physical activity 20.2% (median 21.8%); fair or poor health 17.6% (median 18.6%); ever told they have arthritis 28.0% (median 27.3%).`,
    },
  ],
};

export default northCarolina;

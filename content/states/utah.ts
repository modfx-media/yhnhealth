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
const utah: HoStatePage = {
  slug: "utah",
  name: "Utah",
  abbreviation: "UT",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Utah | YHN",
  metaDescription:
    "Utah residents can start a Health Optimization Program by video with Dr. Lillee Chianese. Book from Mountain time, two hours behind the calendar. There is no YHN clinic in Utah.",
  h1: "Health Optimization Programs by Telehealth in Utah",
  primaryKeyword: "health optimization telehealth in Utah",
  blocks: [
    {
      type: "p",
      text: "Utah sits on Mountain time, two hours behind the Eastern-time clinics Your Health Now operates in Merchantville, New Jersey and Chalfont, Pennsylvania. That difference matters when you book a visit. A 10:00 a.m. Eastern appointment is 8:00 a.m. in Salt Lake City. A 6:00 p.m. Eastern slot is 4:00 p.m. Utah time. The booking calendar at YHN runs on Eastern time, so knowing the offset helps you pick a slot that fits your day.",
    },
    {
      type: "p",
      text: "Most of Utah's population lives along the Wasatch Front corridor — Salt Lake City, Ogden, Provo, and Orem — with a smaller population in southern Utah around St. George. None of those cities has a YHN clinic. Residents in all of them can join a Health Optimization Program by secure video.",
    },
    {
      type: "h2",
      text: "Booking from Mountain time in Utah",
    },
    {
      type: "p",
      text: "YHN's booking calendar operates on Eastern time. If you are in Salt Lake City, Provo, or anywhere else in Utah, subtract two hours from every Eastern time you see. A 9:00 a.m. Eastern consult appears as 7:00 a.m. Mountain. An afternoon slot at 2:00 p.m. Eastern is noon for you. The clinics themselves are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern, which translates to 5:30 a.m. through 6:00 p.m. Mountain time.",
    },
    {
      type: "p",
      text: "You can book the complimentary 30-minute consult through Jane App or by calling (609) 651-7436. Because the booking platform shows Eastern times, double-check the conversion before you confirm.",
    },
    {
      type: "h2",
      text: "The Wasatch Front, and the rest of Utah",
    },
    {
      type: "p",
      text: "The Wasatch Front holds the majority of Utah residents. Salt Lake City anchors the north end, with Ogden further up the corridor. Provo and Orem sit at the southern end of the urban stretch. St. George represents the main population center in southern Utah.",
    },
    {
      type: "p",
      text: "Whether you are on the Wasatch Front or elsewhere in the state, your program access is the same. Video visits do not depend on which city you live in. The only thing that changes based on location is whether you could eventually visit one of YHN's two physical clinics for an in-person exam or chiropractic adjustment — and those are in Merchantville, New Jersey and Chalfont, Pennsylvania.",
    },
    {
      type: "h2",
      text: "What Utah residents can book, and what stays in New Jersey and Pennsylvania",
    },
    {
      type: "p",
      text: "Utah residents are eligible for Health Optimization Programs. These are structured 6- or 12-month pathways covering areas like energy, hormones, weight and metabolism, longevity, heart health, brain health, and related goals. They are offered by secure video to residents of every U.S. state. You can explore the available programs at [health optimization programs](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "What Utah residents do not have is Personalized Clinical Care — YHN's functional medicine telehealth service led by Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, for more complex or ongoing illness. That service is offered only in New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. Utah is not on that list. If you need functional medicine telehealth through YHN specifically and live in Utah, this is something to know before booking.",
    },
    {
      type: "p",
      text: "In-person physical exams and chiropractic adjustments happen only at the two clinic locations. You can see both locations on the [locations page](/locations). A Utah resident would need to travel to New Jersey or Pennsylvania for those services.",
    },
    {
      type: "h2",
      text: "Utah health figures from CDC and Census",
    },
    {
      type: "p",
      text: "The following data comes from the CDC Behavioral Risk Factor Surveillance System (BRFSS) 2024 and the U.S. Census Bureau American Community Survey (ACS) 2024 one-year estimates. These figures describe Utah residents in general, not YHN patients.",
    },
    {
      type: "ul",
      items: [
        "Adult obesity in Utah: 31.0% (median for states and D.C.: 34.2%)",
        "Current smokers among Utah adults: 5.7% (median: 11.6%)",
        "Diabetes diagnosis reported by a doctor: 8.7% of Utah adults (median: 12.0%)",
        "No physical activity in the past month: 16.8% of Utah adults (median: 21.8%)",
        "Ever told they had a form of depression: 23.8% of Utah adults (median: 22.0%)",
        "Residents age 65 or older: 12.4% — the lowest share of any state, compared with 18.0% nationally",
      ],
    },
    {
      type: "p",
      text: "Utah trends younger and leaner than the national median on several measures. The low obesity rate and smoking rate stand out relative to other states. The depression figure sits close to the national median despite the younger population. These numbers provide context for the state overall; individual health depends on many factors.",
    },
    {
      type: "h2",
      text: "Who leads the visits",
    },
    {
      type: "p",
      text: "Health Optimization Programs are led by Dr. Lillee Chianese, DC, ART, CPSC, NRCME. She holds a Doctor of Chiropractic degree — she is not an MD. You can read more about her background on the [meet the doctor page](/meet-the-doctor).",
    },
    {
      type: "p",
      text: "Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, leads Personalized Clinical Care through functional medicine telehealth. That service is available in eight states and Washington, D.C., but not Utah. If you are a Utah resident interested in understanding the difference between the two tracks, the [functional medicine overview](/functional-medicine) explains the approach.",
    },
    {
      type: "p",
      text: "Licensing and scope of practice are confirmed before a first visit. Telehealth rules vary by state and by provider type, so this is handled as part of the onboarding process rather than something you need to resolve on your own.",
    },
    {
      type: "h2",
      text: "Planning your first weeks from Utah",
    },
    {
      type: "p",
      text: "Start with the complimentary 30-minute consult. It is a fit check, not a diagnosis. Book it through Jane App or call (609) 651-7436. If the consult feels like a good match and you choose to continue, your program begins with a 90-minute telehealth visit for intake, goal setting, and selecting either the 6-month or 12-month pathway.",
    },
    {
      type: "p",
      text: "A few practical notes for Utah residents. First, set up a quiet, well-lit space for video visits — the same one you would use for any important call. Second, keep your own primary care doctor involved. A YHN program does not replace your existing physician. Third, if you experience urgent symptoms between visits, go to a local physician or the ER. In a mental health crisis, call or text 988.",
    },
    {
      type: "p",
      text: "The time difference works in favor of scheduling flexibility. Morning slots in Eastern time land early in your day but are manageable. Afternoon Eastern slots fall squarely into your workday afternoon. You have a full range of options across the Eastern-time clinic hours — you just need to account for the two-hour offset when you look at the calendar.",
    },
  ],
  faqs: [
    {
      q: "What time zone does YHN's booking calendar use?",
      a: "Eastern time. The clinics in Merchantville, NJ and Chalfont, PA operate on Eastern time, and the booking calendar reflects that. If you are in Utah on Mountain time, subtract two hours from whatever Eastern time you see when selecting a slot.",
    },
    {
      q: "Does YHN have a clinic in Utah?",
      a: "No. YHN operates two physical clinics — one in Merchantville, New Jersey and one in Chalfont, Pennsylvania. There is no location in Salt Lake City, Ogden, Provo, Orem, or anywhere else in Utah.",
    },
    {
      q: "Is Personalized Clinical Care available to Utah residents?",
      a: "Not currently. Personalized Clinical Care — functional medicine telehealth with Dr. Chris Chianese — is offered only in New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. Utah is not on that list.",
    },
    {
      q: "What can a Utah resident book with YHN?",
      a: "A Health Optimization Program. These are structured 6- or 12-month pathways available by secure video to residents of every U.S. state. They cover areas including energy, hormones, weight and metabolism, longevity, heart health, and brain health.",
    },
    {
      q: "How does the two-hour time difference affect my appointment?",
      a: "A 10:00 a.m. Eastern appointment is 8:00 a.m. in Salt Lake City. A 6:00 p.m. Eastern slot is 4:00 p.m. Mountain time. The booking calendar shows Eastern times, so plan for the conversion when choosing your slot.",
    },
    {
      q: "Does a YHN program replace my primary care doctor?",
      a: "No. A program does not replace your own primary care physician. For urgent symptoms, you would see a local physician or go to the ER. In a mental health crisis, call or text 988.",
    },
    {
      q: "Is Dr. Lillee Chianese a medical doctor?",
      a: "Dr. Lillee Chianese holds a Doctor of Chiropractic degree (DC). She is not an MD. Her credentials also include ART, CPSC, and NRCME certifications. She leads the Health Optimization Programs by secure video.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Utah adult obesity 31.0%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Utah 12.4%; United States 18.0%. Utah has the lowest share of any state.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Utah, 2024 crude prevalence: current smokers 5.7% (median 11.6%); ever told they have diabetes 8.7% (median 12.0%); no leisure-time physical activity 16.8% (median 21.8%); ever told they have a form of depression 23.8% (median 22.0%).`,
    },
  ],
};

export default utah;

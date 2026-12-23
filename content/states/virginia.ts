import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Batch 4 draft, Dec 23, 2026. Drafted with Strata qwen4-35b-a3b-ad-uncensored-q5_k_m, then trimmed and fact-checked. Not for publication before Jan 4, 2027. */
const virginia: HoStatePage = {
  slug: "virginia",
  name: "Virginia",
  abbreviation: "VA",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Virginia | YHN",
  metaDescription:
    "Virginia residents can start a Health Optimization Program by video with Dr. Lillee Chianese, on Eastern time. There is no YHN clinic in Richmond, Northern Virginia, or Hampton Roads.",
  h1: "Health Optimization Programs by Telehealth in Virginia",
  primaryKeyword: "health optimization telehealth in Virginia",
  blocks: [
    {
      type: "p",
      text: "Virginia stretches from the suburbs of Washington, D.C., down through Richmond, out to Hampton Roads on the coast, and west into the Shenandoah Valley and the Blue Ridge Mountains. That geographic range means residents live in very different settings — dense metro corridors near Arlington and Alexandria, mid-size cities like Roanoke, coastal military and port communities around Norfolk and Virginia Beach, and rural counties along the ridge — yet everyone shares one clock. Virginia is on Eastern time, so scheduling a telehealth visit with Your Health Now requires no time-zone conversion at all.",
    },
    {
      type: "p",
      text: "YHN runs two physical clinics: one at 5 W Chestnut Ave in Merchantville, New Jersey, and another at 350 N Main St #201 in Chalfont, Pennsylvania. Neither is in Virginia. There is no YHN office in Arlington, Alexandria, Fairfax, Richmond, Virginia Beach, Norfolk, or Roanoke. What Virginia residents can book is a Health Optimization Program delivered entirely by secure video, led by Dr. Lillee Chianese, DC, ART, CPSC, NRCME. This guide explains what that program covers, how it differs from functional medicine care, and what to expect when you reach out.",
    },
    {
      type: "p",
      text: "One distinction worth knowing up front: Personalized Clinical Care — YHN's functional medicine telehealth service led by Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP — is offered only in nine jurisdictions (New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C.). Virginia is not on that list. Washington, D.C., sits right next to Northern Virginia and does have functional medicine telehealth available for District residents, but that service does not extend across the Potomac into Virginia. Understanding this boundary helps you choose the right starting point.",
    },
    {
      type: "h2",
      text: "Northern Virginia, Richmond, Hampton Roads, and the Valley",
    },
    {
      type: "p",
      text: "Northern Virginia — Arlington, Alexandria, Fairfax — sits directly beside the nation's capital. Residents there often commute into D.C. for work and may already be accustomed to a fast pace and long hours. The Richmond area functions as the state's mid-size urban center, with a mix of professionals, state employees, and families. Hampton Roads (Virginia Beach, Norfolk, Chesapeake) is a large coastal metro area anchored by military installations and the port economy. To the west, the Shenandoah Valley and the Blue Ridge offer a more rural character, with communities spread across longer distances.",
    },
    {
      type: "p",
      text: "None of these regions has a YHN clinic. Every visit — consult, program intake, and ongoing check-ins — happens by secure video. For in-person physical exams or chiropractic adjustments, patients travel to Merchantville, NJ, or Chalfont, PA. Both clinics are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern.",
    },
    {
      type: "h2",
      text: "Choosing between a Health Optimization Program and functional medicine care",
    },
    {
      type: "p",
      text: "YHN offers two distinct pathways, and they serve different needs. A [Health Optimization Program](/health-optimization-programs) is a structured 6- or 12-month pathway designed for people who want a proactive plan around energy, hormones, weight and metabolism, longevity, heart health, brain health, or related goals — even without a major or complex illness. It is available by video to residents of every U.S. state, including Virginia. Dr. Lillee Chianese leads these programs.",
    },
    {
      type: "p",
      text: "Personalized Clinical Care is different. It is functional medicine telehealth for more complex or ongoing illness, led by Dr. Chris Chianese. Because it is offered only in nine jurisdictions, a Virginia resident cannot enroll in Personalized Clinical Care through YHN even though residents of Washington, D.C., next door, can. If you are managing a complicated condition and want functional medicine support, you would discuss your options during the complimentary consult — Dr. Lillee can help clarify what fits your situation, including whether a Health Optimization Program addresses your goals or whether local care alongside the program makes sense.",
    },
    {
      type: "h2",
      text: "Virginia health figures from CDC and Census",
    },
    {
      type: "p",
      text: "The following data come from national surveys and describe Virginia residents in general, not YHN patients. According to CDC BRFSS 2024 crude prevalence estimates:",
    },
    {
      type: "ul",
      items: [
        "6.3% of Virginia adults had no health insurance (median for states and D.C.: 7.5%)",
        "12.9% said a doctor had told them they have diabetes (median: 12.0%)",
        "21.9% reported no physical activity in the past month (median: 21.8%)",
        "16.7% described their health as fair or poor (median: 18.6%)",
        "28.3% had been told they have arthritis (median: 27.3%)",
      ],
    },
    {
      type: "p",
      text: "The U.S. Census Bureau's ACS 2024 1-year estimates put Virginia's population aged 65 and older at 17.6%, slightly below the national figure of 18.0%. These numbers situate Virginia against state medians but do not predict any individual's health trajectory. They simply reflect what survey data shows about the population.",
    },
    {
      type: "h2",
      text: "What Virginia residents can book, and what stays in New Jersey and Pennsylvania",
    },
    {
      type: "p",
      text: "Virginia residents can book a complimentary 30-minute consult — a fit check, not a diagnosis — through Jane App or by calling (609) 651-7436. If the person decides to continue, the program begins with a 90-minute telehealth visit for intake, goal setting, and choosing between 6 or 12 months. All of this happens by video from wherever in Virginia the patient is: an apartment in Alexandria, a home office in Richmond, or a farmhouse near Harrisonburg.",
    },
    {
      type: "p",
      text: "What stays in New Jersey and Pennsylvania is the in-person component: physical exams and chiropractic adjustments at the Merchantville or Chalfont clinic. A Virginia resident who wants those services would schedule a visit and travel to one of the two locations. The booking calendar runs on Eastern time, which — as noted — matches Virginia's clock exactly.",
    },
    {
      type: "p",
      text: "A Health Optimization Program does not replace a person's own primary care doctor. Urgent symptoms still go to a local physician or the ER. In a mental health crisis, call or text 988. Educational information on the site is not a diagnosis or a substitute for an in-person exam.",
    },
    {
      type: "h2",
      text: "Booking on Eastern time from Virginia",
    },
    {
      type: "p",
      text: "Because Virginia shares Eastern time with both YHN clinics and the booking calendar, scheduling is straightforward. A 7:30 a.m. slot on the calendar means 7:30 a.m. for a patient in Norfolk or Charlottesville. No mental math, no converting between zones, no missed appointments because of an hour shift. Clinics are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern, and telehealth visits follow the same time frame.",
    },
    {
      type: "p",
      text: "To book, visit Jane App or call (609) 651-7436. Licensing and scope are confirmed before a first visit because telehealth rules vary by state and provider type. You will not need to figure this out yourself — YHN handles it as part of the intake process.",
    },
    {
      type: "h2",
      text: "Who leads the visits",
    },
    {
      type: "p",
      text: "Dr. Lillee Chianese, DC, ART, CPSC, NRCME, leads Health Optimization Programs by secure video for patients in Virginia and every other state. She is a Doctor of Chiropractic, not an MD. YHN is not a naturopathic clinic. Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, leads Personalized Clinical Care — the functional medicine telehealth service available in nine jurisdictions where Virginia is not included.",
    },
    {
      type: "p",
      text: "Both doctors practice at the New Jersey and Pennsylvania clinics. You can read more about their backgrounds on the [meet the doctor](/meet-the-doctor) page. During a Health Optimization Program, Dr. Lillee handles goal setting, program structure, and ongoing guidance across the 6- or 12-month pathway.",
    },
    {
      type: "h2",
      text: "Getting ready for the consult in Virginia",
    },
    {
      type: "p",
      text: "The complimentary 30-minute consult is a fit check. It is not a diagnosis. Before the call, it helps to have a clear sense of what you want from a program — energy, weight and metabolism, hormone balance, heart health, brain health, longevity, or some combination. If you already see a primary care doctor, note any recent labs or diagnoses so you can reference them during the conversation.",
    },
    {
      type: "p",
      text: "You will need a stable internet connection and a private space for video. Have your questions ready: about what the 6- versus 12-month option involves, how visits are structured, and whether any in-person component at the Merchantville or Chalfont clinic might fit your plans. If you decide to continue after the consult, the next step is a 90-minute telehealth visit where intake, goal setting, and program length are finalized. From there, the program begins.",
    },
  ],
  faqs: [
    {
      q: "Is there a Your Health Now clinic in Virginia?",
      a: "No. YHN operates two physical clinics — one in Merchantville, New Jersey, and one in Chalfont, Pennsylvania. There is no office in Arlington, Alexandria, Fairfax, Richmond, Virginia Beach, Norfolk, or Roanoke. All program visits for Virginia residents happen by secure video.",
    },
    {
      q: "Does a Health Optimization Program replace my primary care doctor?",
      a: "No. A program does not replace your own primary care physician. Urgent symptoms go to a local doctor or the ER, and in a mental health crisis you call or text 988. The program works alongside your existing care, not instead of it.",
    },
    {
      q: "Can a Virginia resident access Personalized Clinical Care (functional medicine telehealth)?",
      a: "Not through YHN at this time. Personalized Clinical Care is offered only to residents of New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. Virginia is not on that list, even though Washington, D.C., borders Northern Virginia.",
    },
    {
      q: "What happens during the complimentary 30-minute consult?",
      a: "It is a fit check, not a diagnosis. You discuss your goals — energy, hormones, weight and metabolism, longevity, heart health, brain health — and determine whether a Health Optimization Program aligns with what you are looking for. You book through Jane App or by calling (609) 651-7436.",
    },
    {
      q: "Do I need to travel to New Jersey or Pennsylvania for any part of the program?",
      a: "The Health Optimization Program is delivered entirely by secure video, so travel is not required for program visits. In-person physical exams and chiropractic adjustments are available only at the Merchantville, NJ, or Chalfont, PA, clinics — those would be separate visits if you choose to schedule them.",
    },
    {
      q: "Is Dr. Lillee Chianese a medical doctor?",
      a: "No. Dr. Lillee is a Doctor of Chiropractic with additional credentials (ART, CPSC, NRCME). YHN is not a naturopathic clinic and not a physician practice. She leads Health Optimization Programs by video for patients in all 50 states.",
    },
    {
      q: "Does the time difference matter when booking from Virginia?",
      a: "No. Virginia is on Eastern time, the same as both YHN clinics and the booking calendar. A slot listed at 7:30 a.m. Eastern is 7:30 a.m. for you, whether you are in Hampton Roads or the Shenandoah Valley.",
    },
  ],
  sources: [
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Virginia 17.6%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Virginia, 2024 crude prevalence: no health insurance 6.3% (median 7.5%); ever told they have diabetes 12.9% (median 12.0%); no leisure-time physical activity 21.9% (median 21.8%); fair or poor health 16.7% (median 18.6%); ever told they have arthritis 28.3% (median 27.3%).`,
    },
  ],
};

export default virginia;

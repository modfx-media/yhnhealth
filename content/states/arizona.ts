import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Batch 3 draft, Dec 17, 2026. Drafted with Strata Qwen4-35B-A3B, then trimmed and fact-checked. Not for publication before Jan 4, 2027. */
const arizona: HoStatePage = {
  slug: "arizona",
  name: "Arizona",
  abbreviation: "AZ",
  presence: "fm-telehealth",
  title: "Health Optimization Telehealth in Arizona | YHN",
  metaDescription:
    "Arizona residents can start a Health Optimization Program by video with Dr. Lillee, or use our existing functional medicine telehealth page for Arizona.",
  h1: "Health Optimization Programs by Telehealth in Arizona",
  primaryKeyword: "health optimization telehealth in Arizona",
  blocks: [
    {
      type: "p",
      text: "If you live in Arizona, Your Health Now already has a page for you: [Functional Medicine Telehealth in Arizona](/functional-medicine/arizona). That page describes Personalized Clinical Care with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, the functional medicine pathway for more complex or ongoing illness. This guide covers the second option open to Arizonans, the [Health Optimization Programs](/health-optimization-programs) led by Dr. Lillee Chianese.",
    },
    {
      type: "p",
      text: "Programs are structured plans of six or twelve months for proactive goals: energy, hormones, weight and metabolism, longevity, heart health, and brain health. They suit people who want a plan even when no major illness is involved. Like the functional medicine pathway, they are video only, because there is no Your Health Now office in Phoenix, Tucson, Mesa, Scottsdale, Flagstaff, or Yuma.",
    },
    {
      type: "h2",
      text: "Two pathways for Arizona residents: programs and Personalized Clinical Care",
    },
    {
      type: "p",
      text: "Arizona is one of nine places where the practice lists both pathways. They serve different needs and are led by different clinicians, and there is no combined package that merges them.",
    },
    {
      type: "h2",
      text: "Choosing between a Health Optimization Program and functional medicine telehealth",
    },
    {
      type: "ul",
      items: [
        "A program fits when your focus is a proactive goal, such as energy, weight and metabolism, hormones, or aging well.",
        "[Personalized Clinical Care in Arizona](/functional-medicine/arizona) is the page to read when a concern is chronic, involves several systems, or has not improved with conventional care.",
        "Unsure? Bring the question to the free consult, which checks fit rather than diagnosing anything.",
      ],
    },
    {
      type: "p",
      text: "Continuing with a program means a 90-minute video visit comes next. It covers intake and goal setting, and it is where you pick six months or twelve.",
    },
    {
      type: "h2",
      text: "Arizona clocks: no daylight saving time in most of the state",
    },
    {
      type: "p",
      text: "Most of Arizona stays on Mountain Standard Time all year and does not change its clocks. Because the booking calendar runs on Eastern time, the gap depends on the season. While the East is on daylight time, roughly March through November, Arizona is three hours behind. In winter the gap shrinks to two hours. The Navajo Nation is the exception: it does observe daylight saving time.",
    },
    {
      type: "ul",
      items: [
        "9:00 a.m. Eastern is 6:00 a.m. in Phoenix during daylight saving time and 7:00 a.m. in winter.",
        "6:00 p.m. Eastern is 3:00 p.m. in Phoenix during daylight saving time and 4:00 p.m. in winter.",
      ],
    },
    {
      type: "p",
      text: "An early Eastern slot can land before dawn in Phoenix in summer, so check the season before you confirm a morning time.",
    },
    {
      type: "h2",
      text: "Older adults and Arizona health figures",
    },
    {
      type: "p",
      text: "Arizona has a larger share of older residents than the country. Census Bureau figures from the 2024 American Community Survey show 19.7% of Arizonans aged 65 or older, compared with 18.0% nationwide. People who want to stay capable as they age can ask about [Longevity & Healthy Aging](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "Weight is another statewide marker. The CDC’s 2024 obesity table lists Arizona at 33.3% of adults. For goals around weight, cravings, or low energy, the [Healthy Weight & Metabolism Program](/health-optimization-programs) is the one to raise.",
    },
    {
      type: "p",
      text: "The CDC’s 2024 Behavioral Risk Factor Surveillance System adds three details. Diabetes had been diagnosed by a doctor in 11.5% of Arizona adults, just under the 12.0% median for states and D.C. Adults reporting no physical activity outside work in the past month came to 21.8%, exactly the median. And 20.1% rated their health fair or poor, above the 18.6% median.",
    },
    {
      type: "p",
      text: "These are statewide figures, not a description of our patients. Diabetes care belongs with your Arizona physician, since a program does not manage that condition.",
    },
    {
      type: "h2",
      text: "What video care cannot do",
    },
    {
      type: "p",
      text: "Some things need a person in the room. Hands-on exams and chiropractic adjustments are offered only at our clinics, 5 W Chestnut Ave, Merchantville, NJ 08109, and 350 N Main St #201, Chalfont, PA 18914. Your own primary care doctor remains your main source of medical care, and urgent symptoms call for a local physician or the ER. If you are in a mental health crisis, call or text 988.",
    },
    {
      type: "p",
      text: "To the west, California has its own guide, [Health Optimization in California](/health-optimization-programs/california), written for California residents.",
    },
    {
      type: "h2",
      text:
        "Preparing for a consult from Arizona",
    },
    {
      type: "p",
      text:
        "Write down your main goals and any diagnoses you already have, and note whether you think a proactive program or functional medicine care is closer to what you need. The consult is the right time to test that guess.",
    },
    {
      type: "p",
      text:
        "Snowbirds and year-round residents alike should check which season it is before booking, because the Arizona-to-Eastern gap changes between summer and winter. Residents of the Navajo Nation should use Mountain time with its seasonal change.",
    },
    {
      type: "h2",
      text: "How to book",
    },
    {
      type: "p",
      text: "The complimentary consult can be reserved through Jane App or by calling (609) 651-7436. Convert the Eastern time to Arizona time for the current season before you confirm. The practice confirms licensing and scope before a first visit, because telehealth rules vary by state and by provider type.",
    },
    {
      type: "p",
      text: "Dr. Lillee’s background is on [Meet the Doctor](/meet-the-doctor), and every published state guide is gathered on the [states hub](/states). Please read the [medical disclaimer](/medical-disclaimer) as well: information on this website is educational and is not a diagnosis.",
    },
  ],
  faqs: [
    {
      q: "Is there a YHN clinic in Arizona?",
      a: "No. There is no office in Phoenix, Tucson, Mesa, Scottsdale, Flagstaff, or Yuma. Both pathways open to Arizona residents are delivered by video.",
    },
    {
      q: "What is the difference between a Health Optimization Program and Personalized Clinical Care?",
      a: "Programs with Dr. Lillee are structured six- or twelve-month pathways for proactive goals. Personalized Clinical Care with Dr. Chris is functional medicine telehealth for more complex or ongoing illness, described on [Functional Medicine Telehealth in Arizona](/functional-medicine/arizona).",
    },
    {
      q: "How does Arizona time affect scheduling?",
      a: "Most of Arizona does not change clocks. Subtract three hours from an Eastern booking during daylight saving time and two hours in winter. The Navajo Nation observes daylight saving time.",
    },
    {
      q: "Can I get an in-person exam or chiropractic adjustment in Arizona?",
      a: "No. Exams and adjustments are only at the Merchantville, NJ and Chalfont, PA clinics.",
    },
    {
      q: "What happens during the complimentary consult?",
      a: "It lasts about half an hour. You talk through your goals and situation, and whether a program, Personalized Clinical Care, or other local care is the better next step.",
    },
    {
      q: "Do I need to stop seeing my primary care doctor if I join a program?",
      a: "No. A program works alongside your existing care. Continue seeing your local physician for routine and urgent needs.",
    },
    {
      q: "Are all the programs open to Arizona residents?",
      a: "Yes. The Health Optimization Programs are offered by video to residents of every U.S. state, including Arizona. They are listed on the [programs page](/health-optimization-programs).",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Arizona adult obesity 33.3%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Arizona 19.7%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Arizona, 2024 crude prevalence: ever told they have diabetes 11.5% (median 12.0%); no leisure-time physical activity 21.8% (median 21.8%); fair or poor health 20.1% (median 18.6%).`,
    },
  ],
};

export default arizona;

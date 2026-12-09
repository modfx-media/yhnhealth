import {
  CDC_BRFSS_2024_HREF,
  CDC_BRFSS_2024_LABEL,
  CDC_OBESITY_2024_HREF,
  CDC_OBESITY_2024_LABEL,
  CENSUS_AGE_65_2024_HREF,
  CENSUS_AGE_65_2024_LABEL,
} from "./citations";
import type { HoStatePage } from "./types";

/** Final Texas copy, Nov 13, 2026. Broken article URLs were retargeted to /articles/functional-medicine-fatigue-root-causes. */
/** Dec 9, 2026: shared credential and program-blurb text replaced with one link line; state-specific CDC BRFSS 2024 figures added (see Sources). */
const texas: HoStatePage = {
  slug: "texas",
  name: "Texas",
  abbreviation: "TX",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Texas | YHN",
  metaDescription: "Texas residents can start a Health Optimization Program by video with Dr. Lillee Chianese. There is no YHN clinic in Texas. Book on Central or Mountain time.",
  h1: "Health Optimization Programs by Telehealth in Texas",
  primaryKeyword: "health optimization telehealth in Texas",
  blocks: [
    {
      type: "p",
      text: "Texas is too large to treat as a single waiting room, and Your Health Now does not have a Texas clinic \u2014 not in Austin, Houston, Dallas, San Antonio, Fort Worth, or El Paso. We will not pretend otherwise.",
    },
    {
      type: "p",
      text: "What a Texan can start, from the Piney Woods to the Permian Basin, is a Health Optimization Program run over video: a planned stretch of work on energy, hormones, weight, or how you want to feel at sixty. It is not built for someone who needs a complicated illness worked up. The first call is a short fit check. If you go ahead, a ninety-minute history visit follows, and the program itself runs six or twelve months.",
    },
    {
      type: "p",
      text: "Personalized Clinical Care, our functional medicine pathway for complex or long-running illness, is not listed for Texas. The [Functional Medicine](/functional-medicine) page shows where it is open. If your problem is chronic, touches several body systems, or has not improved with standard care, tell us on the first call. We will not sign a Texan up for a program just so the state has a listing.",
    },
    {
      type: "p",
      text: "Austin, San Antonio, Houston, and Dallas feel like different states from the driver\u2019s seat, and El Paso is a long way from all of them. None of those cities has a Your Health Now office. A Houston patient and an Austin patient get the same video visit with Dr. Lillee. Fort Worth is not a separate program from Dallas, and the Panhandle is not a separate program from the Gulf.",
    },
    {
      type: "h2",
      text: "What is open in Texas \u2014 and what is not",
    },
    {
      type: "p",
      text: "Open to Texas residents:",
    },
    {
      type: "ul",
      items: [
        "Every [Health Optimization Program](/health-optimization-programs) by secure video, whether you log in from Lubbock, Laredo, or a ranch outside Abilene.",
        "A free 30-minute consult, booked through Jane App or by calling (609) 651-7436, to check fit before any paid visit.",
      ],
    },
    {
      type: "p",
      text: "Not offered in Texas:",
    },
    {
      type: "ul",
      items: [
        "No office in Austin, Houston, Dallas, San Antonio, Fort Worth, or El Paso. A hands-on exam or an adjustment means going to Merchantville, New Jersey, at 5 W Chestnut Ave, or Chalfont, Pennsylvania, at 350 N Main St #201. The distance between Texas cities is already a drive. The program does not add a flight east unless you choose one.",
        "Personalized Clinical Care is not listed for Texas. Living in Houston or Austin does not add the state to the nine-place clinical list on the live site.",
        "Nothing here claims Dr. Lillee is licensed for every Texas service. Scope is confirmed for your part of the state before a first appointment.",
      ],
    },
    {
      type: "h2",
      text: "How care works from Texas, including the two clocks",
    },
    {
      type: "p",
      text: "Most of Texas is on Central time, one hour behind the clocks in our New Jersey and Pennsylvania clinics. The far-west corner, including El Paso and Hudspeth County, is on Mountain time, two hours behind. The Your Health Now calendar and the posted clinic hours \u2014 Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern \u2014 need to be converted before you pick a slot.",
    },
    {
      type: "p",
      text: "On Central time:",
    },
    {
      type: "ul",
      items: [
        "10:00 a.m. Eastern is 9:00 a.m. Central.",
        "1:00 p.m. Eastern is 12:00 p.m. Central.",
        "8:00 p.m. Eastern, the close of posted clinic hours, is 7:00 p.m. Central.",
      ],
    },
    {
      type: "p",
      text: "On Mountain time, subtract one more hour from those Central examples, or two hours from Eastern. An early Eastern slot can still be before a typical El Paso workday starts.",
    },
    {
      type: "p",
      text: "Houston, Dallas, Austin, and San Antonio book on Central time, one hour behind the New Jersey clock. El Paso and Hudspeth County book on Mountain time, two hours behind. The opening call, through Jane App or (609) 651-7436, is a fit check sized to that clock. It does not diagnose you, and it is not a clinic visit in a Texas city. If you continue, the ninety-minute video meeting sets history and goals, and you choose six months or a year.",
    },
    {
      type: "p",
      text: "Nobody gets a separate Austin, Houston, or West Texas version. What changes from one part of Texas to another is the clock you book on, and whether you would ever fly east for hands-on care at one of the two offices. Most Texans never do.",
    },
    {
      type: "h2",
      text: "Texas numbers from the CDC and the Census Bureau",
    },
    {
      type: "p",
      text: "None of the numbers below come from our patients. They are statewide survey and census figures. They tell you about Texas, not about you.",
    },
    {
      type: "p",
      text: "On the CDC\u2019s 2024 BRFSS obesity table, built from what adults report about their own height and weight ([adult obesity by state, 2024](https://www.cdc.gov/obesity/media/pdfs/2025/12/2011-2024-overall-obesity-prevalence-map-508.pdf)), Texas sits at 35.6%. That is roughly one adult in three. If weight, cravings, or a slow metabolism is why you are reading this, ask about the [Healthy Weight & Metabolism Program](/health-optimization-programs) on the consult. Nobody can promise a number on the scale, and we will not.",
    },
    {
      type: "p",
      text: "Texas skews young. Census Bureau ACS 1-year estimates for 2024 put 14.0% of Texans at 65 or older, against 18.0% for the whole country. Most Texans who call us are working age, and the conversation is usually about energy, sleep, and hormones while holding down a job and a long drive. That is where [Energy Restoration](/health-optimization-programs) and [Hormone Balance & Vitality](/health-optimization-programs) come in. For reading before the call, try [why fatigue persists](/articles/functional-medicine-fatigue-root-causes) and [when functional medicine and conventional care each fit](/articles/functional-medicine-vs-conventional).",
    },
    {
      type: "p",
      text: "The same 2024 CDC survey, the Behavioral Risk Factor Surveillance System, asked Texans a few other questions that matter here. 25.1% said they had done no physical activity or exercise outside their job in the past month, above the 21.8% median for the states and D.C. 24.0% said they had no one they think of as their personal doctor or health care provider, the highest share of the ten states we cover and well over the 16.1% median. And 17.4% said that at some point in the past year they needed to see a doctor but could not because of the cost.",
    },
    {
      type: "p",
      text: "Put together, that is a lot of Texans without a regular doctor. A video program does not fix that, and it should not be your only care. If you do not have a primary care doctor in Texas, finding one is worth doing alongside anything you start with us, especially because 13.5% of Texas adults in the same survey said a doctor had told them they have diabetes, and diabetes needs regular local follow-up.",
    },
    {
      type: "p",
      text: "Longer-range goals are welcome too. The [Longevity & Healthy Aging Program](/health-optimization-programs) is open to Texans of any age, and the Heart Health Optimization Program is there for people with a family history they want to get ahead of. Neither is emergency care. Chest pain or stroke signs mean 911 or the nearest Texas ER, not a video booking.",
    },
    {
      type: "h2",
      text: "Who you see, and where a program stops",
    },
    {
      type: "p",
      text: "Health Optimization visits are with a Doctor of Chiropractic, not an MD. Training and background are on [Meet the Doctor](/meet-the-doctor), and every program is described on the [programs page](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "If the first call shows your case is bigger than a program, we will tell you. For a Texan the better answer may be a local physician, a specialist in Houston or Dallas, or a clinic closer to home, not a program stretched to fit.",
    },
    {
      type: "h2",
      text: "How to start",
    },
    {
      type: "p",
      text: "Book a complimentary 30-minute consult through Jane App, or call (609) 651-7436, and convert the slot to Central or Mountain time before you confirm it. You can also [contact us](/contact-us) if you need help with the time conversion or with a question that is not the consult itself. Published states are listed on the [states hub](/states). Clinic addresses, if you ever need them, are on [Locations](/locations). In-person [family chiropractic care](/family-chiropractic-care) is only at those two offices, not in Texas.",
    },
    {
      type: "p",
      text: "Educational information on this website is not a diagnosis or a substitute for an in-person exam. See the [medical disclaimer](/medical-disclaimer).",
    },
  ],
  faqs: [
    {
      q: "Do you have an office in Austin, Houston, Dallas, or San Antonio?",
      a: "No. There is nothing in Texas. Visits happen over secure video wherever you are in the state, and our only two offices are in New Jersey and Pennsylvania.",
    },
    {
      q: "Can a Texan get the functional medicine pathway, Personalized Clinical Care?",
      a: "Not at the moment. In Texas the listed option is a Health Optimization Program by video. The clinical pathway for more complex illness is listed for other states, which the Functional Medicine page names.",
    },
    {
      q: "What time should I book if I live in Texas?",
      a: "The calendar is Eastern time. Most of Texas is Central time, so subtract one hour. If you live in El Paso or Hudspeth County, you are on Mountain time; subtract two hours. Posted hours that run until 8:00 p.m. Eastern close at 7:00 p.m. Central and 6:00 p.m. Mountain.",
    },
    {
      q: "Can I get adjusted as part of a Texas program?",
      a: "No. Adjustments need hands on, and those only happen at the Merchantville and Chalfont offices. Everything for Texas patients is on video.",
    },
    {
      q: "Is the program any different if I live in a major metro, or only if I live far from one?",
      a: "No. The program is open to Texas residents statewide. There is no metro requirement, because there is no Texas office to be near.",
    },
    {
      q: "What if a program is the wrong fit for me?",
      a: "Say so on the free call. We would rather tell a Texan that a local doctor or specialist is the better next step than sell a six-month program that does not match the problem.",
    },
    {
      q: "Why does this page talk about having a regular doctor?",
      a: "Because in the CDC\u2019s 2024 survey, 24.0% of Texas adults said they had no personal doctor or health care provider. A video program is meant to sit next to local primary care, not take its place.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Texas adult obesity 35.6%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Texas 14.0%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Texas, 2024 crude prevalence: no leisure-time physical activity 25.1% (median 21.8%); no personal doctor or health care provider 24.0% (median 16.1%); could not see a doctor because of cost 17.4% (median 11.5%); ever told they have diabetes 13.5%.`,
    },
  ],
};

export default texas;

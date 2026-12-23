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
const colorado: HoStatePage = {
  slug: "colorado",
  name: "Colorado",
  abbreviation: "CO",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Colorado | YHN",
  metaDescription:
    "Colorado residents can start a Health Optimization Program by video with Dr. Lillee Chianese. Book in Mountain time. There is no YHN clinic in Colorado.",
  h1: "Health Optimization Programs by Telehealth in Colorado",
  primaryKeyword: "health optimization telehealth in Colorado",
  blocks: [
    {
      type: "p",
      text: "Denver’s clocks run two hours behind Merchantville and Chalfont. That gap is the first practical thing a Coloradan should know about booking with us, because the calendar shows Eastern time. The second is simpler: Your Health Now has no clinic in Colorado, so every program visit happens by video.",
    },
    {
      type: "p",
      text: "A [Health Optimization Program](/health-optimization-programs) is a structured plan lasting six months or a year. People use one when they want to work deliberately on energy, hormones, weight, or how they are aging, even if nothing is seriously wrong. It opens with a free half-hour conversation to see whether it fits.",
    },
    {
      type: "p",
      text: "Colorado’s map splits in two. Denver, Colorado Springs, Fort Collins, and Boulder sit along the Front Range, east of the high peaks. Grand Junction and Durango are on the Western Slope, beyond the Continental Divide and its mountain passes. For video care the mountain passes do not matter. For hands-on care they would, and that is why it helps to know upfront that exams and adjustments are only offered at our two Eastern offices.",
    },
    {
      type: "h2",
      text: "Altitude, outdoor life, and health goals in Colorado",
    },
    {
      type: "p",
      text: "Denver sits about 5,280 feet, one mile, above sea level, which is why it is called the Mile High City. Plenty of Coloradans hike, ski, ride, or run, and some of them still want a clearer plan for sleep, nutrition, energy, or weight. A program can give that plan a structure. It does not replace your own doctor, and nobody can promise you a result.",
    },
    {
      type: "p",
      text: "For tiredness or low energy, one option is [Energy Restoration](/health-optimization-programs). Those thinking about hormones ask about [Hormone Balance & Vitality](/health-optimization-programs). The programs page lists every option.",
    },
    {
      type: "h2",
      text: "What Colorado residents can book, and what stays in New Jersey and Pennsylvania",
    },
    {
      type: "p",
      text: "Coloradans can book any Health Optimization Program on video, and the opening consult costs nothing. What they cannot book is Personalized Clinical Care. That functional medicine pathway, led by Dr. Chris Chianese, is meant for complex or ongoing illness and is listed only in New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C.",
    },
    {
      type: "p",
      text: "Arizona shares a border with Colorado and has a [functional medicine telehealth page](/functional-medicine/arizona). It is written for people who live in Arizona, though, so it is not a route for a Colorado resident.",
    },
    {
      type: "p",
      text: "Our offices are at 5 W Chestnut Ave, Merchantville, NJ 08109, and 350 N Main St #201, Chalfont, PA 18914. If you ever want an in-person exam or a chiropractic adjustment, that is where it happens, booked separately from any program.",
    },
    {
      type: "h2",
      text: "Booking from Mountain time",
    },
    {
      type: "p",
      text: "Clinic hours are Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. Subtract two hours for Colorado:",
    },
    {
      type: "ul",
      items: [
        "10:00 a.m. Eastern is 8:00 a.m. in Colorado.",
        "2:00 p.m. Eastern is noon in Colorado.",
        "6:00 p.m. Eastern is 4:00 p.m. in Colorado.",
        "When the clinics close at 8:00 p.m. Eastern, it is 6:00 p.m. in Colorado.",
      ],
    },
    {
      type: "h2",
      text: "Colorado health figures from CDC and Census",
    },
    {
      type: "p",
      text: "Start with weight. The CDC’s 2024 obesity map, built from adults’ own reports of height and weight, shows 25.0% of Colorado adults in the obesity range. No other state was lower that year. The [Healthy Weight & Metabolism Program](/health-optimization-programs) is still open to Coloradans who want help with weight or cravings, because a low state figure says nothing about any one person.",
    },
    {
      type: "p",
      text: "Movement tells a similar story. Only 15.6% of Colorado adults said they had done no physical activity outside work in the past month, while the typical state sat at 21.8%. Fewer than one in ten, 8.4%, had been told by a doctor that they have diabetes, compared with a 12.0% median. Both numbers come from the CDC’s 2024 Behavioral Risk Factor Surveillance System.",
    },
    {
      type: "p",
      text: "The same survey asked people to rate their own health. In Colorado, 15.3% chose fair or poor, against 18.6% for the median state.",
    },
    {
      type: "p",
      text: "Age is the other contrast. Colorado has a younger population than the country: 16.5% of residents were 65 or older in the Census Bureau’s 2024 American Community Survey, compared with 18.0% of Americans overall. Plenty of working-age adults still plan ahead, and [Longevity & Healthy Aging](/health-optimization-programs) is there for them.",
    },
    {
      type: "p",
      text: "None of these figures describes our patients, and a program is not diabetes care. Anyone managing diabetes should keep working with their Colorado physician.",
    },
    {
      type: "h2",
      text:
        "Planning your first weeks from Colorado",
    },
    {
      type: "p",
      text:
        "Before the consult, it helps to write down the two or three goals that matter most to you, such as steadier energy through the afternoon, better sleep, or a weight you can maintain. Bring any questions about how the six-month and twelve-month pathways differ, because that choice is made at the 90-minute visit.",
    },
    {
      type: "p",
      text:
        "Pick a consult time when you can talk privately, and remember the Mountain time conversion. If you are on the Western Slope, the clock is the same as in Denver, so the same two-hour difference applies.",
    },
    {
      type: "h2",
      text: "Who leads the visits",
    },
    {
      type: "p",
      text: "Dr. Lillee leads Health Optimization visits. She holds a chiropractic doctorate and is not an MD. You can read about her training on [Meet the Doctor](/meet-the-doctor). The free conversation checks fit rather than diagnosing anything. If you go ahead, a 90-minute video visit follows, covering your history and goals and whether you want six months or twelve.",
    },
    {
      type: "h2",
      text: "Starting from Denver, the Front Range, or the Western Slope",
    },
    {
      type: "p",
      text: "Reserve the free consult through Jane App or at (609) 651-7436, and remember to convert the slot to Mountain time. Before any first visit, the practice confirms licensing and scope, since telehealth rules differ from state to state and by type of provider.",
    },
    {
      type: "p",
      text: "Chest pain, sudden weakness, or any other urgent symptom needs a Colorado doctor or an emergency room, not a video program. If you are in a mental health crisis, call or text 988.",
    },
    {
      type: "p",
      text: "To see which other states have guides, open the [states hub](/states). Questions unrelated to booking can go through [contact us](/contact-us). Please also read the [medical disclaimer](/medical-disclaimer): nothing on this website is a diagnosis.",
    },
  ],
  faqs: [
    {
      q: "Is there a Your Health Now clinic in Denver or anywhere else in Colorado?",
      a: "No. There is no office in Denver, Colorado Springs, Aurora, Fort Collins, Boulder, or Grand Junction. Coloradans do the program on video, and the two physical offices are in Merchantville, New Jersey, and Chalfont, Pennsylvania.",
    },
    {
      q: "Can Colorado residents use functional medicine telehealth with Dr. Chris?",
      a: "Not currently. Personalized Clinical Care is listed only for New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. Coloradans can use the Health Optimization Programs.",
    },
    {
      q: "What time is my visit in Colorado?",
      a: "Two hours earlier than the Eastern time on the calendar. A 10:00 a.m. Eastern slot is 8:00 a.m. in Denver.",
    },
    {
      q: "Colorado has the lowest obesity rate in the country. Is a weight program still relevant?",
      a: "It can be. State averages do not describe individuals. If weight, cravings, or metabolism is your goal, raise the Healthy Weight & Metabolism Program on the consult.",
    },
    {
      q: "Does a program replace my primary care doctor?",
      a: "No. It works alongside the care you already receive. Keep seeing your own physician for routine and urgent needs.",
    },
    {
      q: "What happens on the complimentary consult?",
      a: "You spend about half an hour talking through your goals and whether a program makes sense. Nothing is diagnosed, and you are not signed up for anything.",
    },
    {
      q: "Can I get a chiropractic adjustment as part of a Colorado program?",
      a: "No. Adjustments are in person only, in New Jersey and Pennsylvania. Program visits for Coloradans are on video.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Colorado adult obesity 25.0%, the lowest of the 50 states on that table.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Colorado 16.5%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Colorado, 2024 crude prevalence: ever told they have diabetes 8.4% (median 12.0%); no leisure-time physical activity 15.6% (median 21.8%); fair or poor health 15.3% (median 18.6%).`,
    },
    {
      text: "Denver elevation, about 5,280 feet (one mile) above sea level: U.S. Geological Survey.",
    },
  ],
};

export default colorado;

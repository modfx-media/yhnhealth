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
const illinois: HoStatePage = {
  slug: "illinois",
  name: "Illinois",
  abbreviation: "IL",
  presence: "ho-telehealth",
  title: "Health Optimization Telehealth in Illinois | YHN",
  metaDescription:
    "Illinois residents can start a Health Optimization Program by video with Dr. Lillee Chianese. There is no YHN clinic in Illinois. Book on Central time.",
  h1: "Health Optimization Programs by Telehealth in Illinois",
  primaryKeyword: "health optimization telehealth in Illinois",
  blocks: [
    {
      type: "p",
      text: "Chicago and downstate Illinois can feel like different worlds. One is a dense metro ringed by collar counties; the other stretches through Rockford, Peoria, Champaign-Urbana, and Springfield to the Metro East across the river from St. Louis. Your Health Now has no office in either. What Illinois residents can use is a [Health Optimization Program](/health-optimization-programs) delivered by secure video.",
    },
    {
      type: "p",
      text: "A program is a plan that runs for six months or a full year. It is built for people who want a structured approach to energy, hormones, weight and metabolism, heart health, brain health, or aging well, and who are not necessarily dealing with a serious illness.",
    },
    {
      type: "h2",
      text: "Chicago, the collar counties, and downstate: one program, one video visit",
    },
    {
      type: "p",
      text: "Someone commuting on the Metra and someone driving county roads outside Springfield get the same video visit. There is no Chicago version and no downstate version. The program itself never requires a trip to New Jersey or Pennsylvania.",
    },
    {
      type: "p",
      text: "The first step is a complimentary 30-minute consult. Think of it as a conversation about fit, not an examination. If you decide to continue, a 90-minute video visit follows, where your history and goals are reviewed and you choose between the six-month and twelve-month pathway.",
    },
    {
      type: "h2",
      text: "Programs open to Illinois residents",
    },
    {
      type: "p",
      text: "Every program on the programs page is open to people living in Illinois. Three examples are the [Healthy Weight & Metabolism Program](/health-optimization-programs), [Energy Restoration](/health-optimization-programs), and [Heart Health Optimization](/health-optimization-programs).",
    },
    {
      type: "p",
      text: "Illinois is not on the list for Personalized Clinical Care, the functional medicine telehealth pathway with Dr. Chris Chianese that handles more complex or ongoing illness. That list is New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C. If your situation is complex or chronic, mention it during the consult so you can be directed to suitable care.",
    },
    {
      type: "h2",
      text: "Central time and the Eastern booking calendar",
    },
    {
      type: "p",
      text: "Illinois keeps Central time from Chicago to Cairo, one hour behind the Eastern calendar used for booking. Subtract an hour from whatever the calendar shows:",
    },
    {
      type: "ul",
      items: [
        "An 8:00 a.m. Eastern slot is 7:00 a.m. in Illinois.",
        "When the calendar says 9:00 a.m. Eastern, it is 8:00 a.m. in Chicago or Springfield.",
        "A 4:00 p.m. Eastern slot is 3:00 p.m. in Illinois.",
        "A 7:00 p.m. Eastern slot is 6:00 p.m. in Illinois.",
      ],
    },
    {
      type: "h2",
      text: "What Illinois health data shows",
    },
    {
      type: "p",
      text: "Roughly a third of Illinois adults, 34.2%, fell in the obesity range on the CDC’s 2024 state obesity table. That is one reason weight and metabolism goals deserve a clear place on this page. The program does not treat a diagnosis, and results vary from person to person.",
    },
    {
      type: "p",
      text: "Illinois looks much like the country by age. In the Census Bureau’s 2024 American Community Survey, 17.9% of Illinoisans were 65 or older, against 18.0% of the U.S. population.",
    },
    {
      type: "p",
      text: "Three more answers from the CDC’s 2024 Behavioral Risk Factor Surveillance System help fill in the picture. Diabetes: 12.8% of Illinois adults had been told by a doctor they have it, a little above the 12.0% median for states and D.C. Activity: 23.3% had done no physical activity outside work in the past month, compared with 21.8%. Depression: 20.8% had ever been told they have a depressive disorder, a little under the 22.0% median.",
    },
    {
      type: "p",
      text: "Diabetes belongs with your own doctor, and depression belongs with a physician or a mental health professional. A program adds structure around personal goals; it does not manage either condition.",
    },
    {
      type: "p",
      text: "Ticks are part of the Illinois picture as well. CDC’s national surveillance tables for 2023 list 372 Lyme disease cases from Illinois, of which 324 were confirmed and 48 probable. Lyme care is not something a Health Optimization Program provides. Background reading is on [Lyme disease solutions](/lyme-disease-solutions) and in the article [on chronic Lyme](/articles/chronic-lyme-functional-medicine).",
    },
    {
      type: "h2",
      text: "Illinois and Michigan: separate pages for separate states",
    },
    {
      type: "p",
      text: "Across the state line to the northeast, Michigan has a published guide of its own: [Health Optimization in Michigan](/health-optimization-programs/michigan). It covers Michigan residents. Illinois residents should stay on this page.",
    },
    {
      type: "h2",
      text:
        "Getting ready for the consult in Illinois",
    },
    {
      type: "p",
      text:
        "A short list helps: what you want to change, what you have already tried, and any conditions your own doctor is managing. That lets Dr. Lillee tell you quickly whether a program is the right fit or whether local care should come first.",
    },
    {
      type: "p",
      text:
        "If you work early shifts in Chicago or commute from the collar counties, look at afternoon Eastern slots, which fall an hour earlier on your clock. Downstate residents can plan the same way.",
    },
    {
      type: "h2",
      text: "The clinician and the limits of video care",
    },
    {
      type: "p",
      text: "Dr. Lillee Chianese leads the Health Optimization visits. Her letters are DC, ART, CPSC, NRCME; she is a chiropractic physician rather than an MD, and the practice is not a naturopathic clinic. Her training is summarized on [Meet the Doctor](/meet-the-doctor).",
    },
    {
      type: "p",
      text: "Video has limits. It cannot include a hands-on examination, and a program is no substitute for your Illinois primary care doctor. For urgent symptoms, contact a local physician or go to the emergency room. For a mental health crisis, call or text 988.",
    },
    {
      type: "p",
      text: "Because telehealth rules differ by state and by provider type, licensing and scope are confirmed before a first visit.",
    },
    {
      type: "h2",
      text: "Booking your consult",
    },
    {
      type: "p",
      text: "Use Jane App, or call (609) 651-7436, to reserve the free consult, and take an hour off the Eastern time shown. You can find the clinic addresses on [Locations](/locations) and send other questions through [contact us](/contact-us). The [states hub](/states) lists every published guide.",
    },
    {
      type: "p",
      text: "Nothing on this website is a diagnosis, and online information cannot replace an in-person examination. The [medical disclaimer](/medical-disclaimer) explains this in full.",
    },
  ],
  faqs: [
    {
      q: "Is there a Your Health Now clinic in Chicago or elsewhere in Illinois?",
      a: "No. There is no office in Chicago, the collar counties, Rockford, Peoria, Springfield, or Champaign. Illinois residents use the programs on secure video. The two physical offices are in Merchantville, New Jersey, and Chalfont, Pennsylvania.",
    },
    {
      q: "Can Illinois residents use Personalized Clinical Care?",
      a: "Not currently. Personalized Clinical Care with Dr. Chris is listed only for New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington, and Washington, D.C.",
    },
    {
      q: "How does Central time affect my appointment?",
      a: "Illinois is one hour behind the Eastern booking calendar. A 9:00 a.m. Eastern slot is 8:00 a.m. in Illinois.",
    },
    {
      q: "I live near the Michigan state line. Which state page applies to me?",
      a: "Use the page for the state where you live. The [Michigan guide](/health-optimization-programs/michigan) is written for Michigan residents.",
    },
    {
      q: "Does the program replace my primary care doctor?",
      a: "No. It adds a structured plan around specific goals and works alongside your existing care. It does not take over routine or urgent medical needs.",
    },
    {
      q: "I think I have Lyme disease. Should I book a program?",
      a: "Not as a substitute for Lyme care. A Health Optimization Program does not treat Lyme disease. Tell us why you are calling on the free consult so you are pointed to the right kind of care.",
    },
    {
      q: "How do I start?",
      a: "Reserve the complimentary 30-minute consult through Jane App or by calling (609) 651-7436. If you continue, a 90-minute video visit comes next.",
    },
  ],
  sources: [
    {
      href: CDC_OBESITY_2024_HREF,
      text: `${CDC_OBESITY_2024_LABEL}. Illinois adult obesity 34.2%.`,
    },
    {
      href: CENSUS_AGE_65_2024_HREF,
      text: `${CENSUS_AGE_65_2024_LABEL}. Illinois 17.9%; United States 18.0%.`,
    },
    {
      href: CDC_BRFSS_2024_HREF,
      text: `${CDC_BRFSS_2024_LABEL}. Illinois, 2024 crude prevalence: ever told they have diabetes 12.8% (median 12.0%); no leisure-time physical activity 23.3% (median 21.8%); ever told they have a depressive disorder 20.8% (median 22.0%).`,
    },
    {
      href: CDC_NNDSS_2023_HREF,
      text: `${CDC_NNDSS_2023_LABEL}. Illinois, 2023: 372 reported Lyme disease cases (324 confirmed, 48 probable).`,
    },
  ],
};

export default illinois;

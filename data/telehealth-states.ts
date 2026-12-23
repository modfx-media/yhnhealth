/**
 * Functional medicine telehealth coverage, one entry per state Dr. Chris
 * Chianese (MS, DC, CPSC, IFM FMCP) sees patients in via secure video visit.
 *
 * Only New Jersey and Pennsylvania have a physical YHN clinic (Merchantville,
 * NJ and Chalfont, PA). Every other state is telehealth-only. State-specific
 * legal/licensing and care-team facts are not yet confirmed by
 * the client - those fields are intentionally left blank/generic in the copy
 * and flagged with a `{/* TODO: needs client info *}/` comment in
 * components/page/StateTelehealthPage.tsx rather than guessed at here.
 */

export type TelehealthState = {
  slug: string;
  /** Full display name, e.g. "New Jersey". */
  name: string;
  /** Postal abbreviation, e.g. "NJ". Used for title tags and schema. */
  abbreviation: string;
  /** True only for the two states with a physical YHN clinic. */
  hasOffice: boolean;
  /** Clinic city name, only set when hasOffice is true. */
  officeCity?: string;
  /** Title tag, kept under 60 characters. */
  title: string;
  /** Meta description, ~150-160 characters. */
  metaDescription: string;
  /** 40-60 word direct-answer paragraph placed right under the H1. */
  directAnswer: string;
  /**
   * Paragraphs that stay true if you delete the state name from a sibling page.
   * Geography and scheduling only. No licensing or care-team network claims.
   */
  localGuide: string[];
  /** One scheduling fact that is true for this state and not copy-pasted. */
  scheduling: string;
  faq: { q: string; a: string }[];
  /**
   * Optional state-specific text for the five patient-question H2 sections.
   * When absent, the shared template text renders unchanged.
   */
  sections?: {
    available: string;
    licensing: string;
    carePlan: string;
    inPerson: string;
    insurance: string;
  };
};

export const TELEHEALTH_STATES: TelehealthState[] = [
  {
    slug: "new-jersey",
    name: "New Jersey",
    abbreviation: "NJ",
    hasOffice: true,
    officeCity: "Merchantville",
    title: "Functional Medicine NJ | Dr. Chianese, IFM Certified",
    metaDescription:
      "Get root-cause care from an IFM-certified functional medicine doctor in NJ. Telehealth statewide, plus our Merchantville clinic. Book a free 30-min consult.",
    directAnswer:
      "Your Health Now provides functional medicine care to New Jersey residents through secure video consultations with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP. Because the Merchantville clinic is located in your state, patients can choose to combine virtual root-cause care plans with in-person chiropractic adjustments or physical exams at this specific site. All new patients begin with a free thirty-minute fit-check call to determine the best pathway for their needs.",
    localGuide: [
      "New Jersey stands out in our network because it is one of only two states where Your Health Now operates a physical clinic. While we provide telehealth services to patients in nine locations, the Merchantville office allows New Jersey residents a unique logistical advantage: you can access both virtual functional medicine and in-person chiropractic care without leaving your state. This proximity changes how patients structure their care journey. For those living in North Jersey, near New York or Connecticut, the drive to Chalfont might be comparable to the drive to Merchantville, but for Central and South Jersey residents, the local clinic is significantly more accessible. If you want both, the functional medicine case can stay on video while chiropractic adjustments are booked as separate in-person visits at the Merchantville location.",
      "The distinction between virtual and in-person care is critical to understand before booking. Functional medicine, which focuses on root-cause analysis of chronic conditions like metabolic dysfunction or autoimmune issues, is delivered via secure video by Dr. Chris Chianese. This lets Dr. Chris review your history and care plan with you without requiring travel. However, chiropractic adjustments cannot be performed over a screen. Therefore, if your care plan includes both functional medicine and chiropractic care, these are booked as separate events. This separation ensures that each service is delivered with the appropriate tools and environment.",
      "The entry point for all patients is a free thirty-minute consult booked through Jane App. This is not a treatment session, nor is it a diagnostic evaluation in the traditional sense. It is a fit-check. Dr. Chris Chianese uses this time to assess whether your case aligns better with Personalized Clinical Care, which is tailored individually, or one of the twelve Health Optimization Programs managed by Dr. Lillee Chianese. For New Jersey patients, this consult also helps determine if you need in-person services. New Jersey patients can also use it to ask whether an in-person exam or adjustment at Merchantville makes sense for them.",
      "Scheduling logistics are simplified by time zone alignment. New Jersey operates entirely on Eastern Time. Our booking calendar displays times in Eastern Time. This means that if you book a slot for 2:00 PM, it will be 2:00 PM on your clock, regardless of whether you live in Newark, Princeton, or Atlantic City. The Merchantville clinic operates Monday through Friday from 7:30 AM to 8:00 PM Eastern.",
      "Understanding the health landscape of New Jersey helps contextualize why root-cause care is vital here. According to the CDC's 2024 BRFSS data, 10.8% of adults in New Jersey have doctor-diagnosed diabetes, which is below the median of states and DC of 12.0%. However, obesity rates are also a concern; 27.7% of adults report a BMI of 30 or higher, compared to the median of 34.2%. These figures describe New Jersey adults, not Your Health Now patients.",
      "Mental health figures add another piece of context. The CDC's 2024 BRFSS data indicates that 13.3% of New Jersey adults have ever been diagnosed with depression, notably lower than the median of states and DC of 22.0%. Separately, 13.2% reported 14 or more days of poor mental health in the past month, compared with a 15.6% median of states and DC.",
      "Financial barriers are also relevant for New Jersey residents. Data from the CDC's 2024 BRFSS shows that 10.2% of adults in NJ report having no health insurance, which is higher than the median of states and DC of 7.5%. Additionally, 12.9% report being unable to see a doctor due to cost in the past twelve months, compared to the median of 11.5%. The free 30-minute consult is a no-obligation first conversation, and it is where questions about insurance and payment can be raised.",
      "The Merchantville clinic itself is a working space, not just a mailing address. Located at 5 W Chestnut Ave, it is staffed by our care team for physical exams and adjustments. The phone number (856) 532-2063 is available for local coordination. Patients who need hands-on care can book directly with this team, while their functional medicine case remains under Dr. Chris's virtual management.",
    ],
    scheduling:
      "New Jersey is entirely within the Eastern Time Zone, matching our clinic hours. A booking time on our calendar corresponds directly to your local clock, eliminating any time-zone conversion confusion.",
    faq: [
      {
        q: "If I live in North Jersey, do I need to drive to the Merchantville clinic for my functional medicine visits?",
        a: "No. Functional medicine consultations with Dr. Chris Chianese are conducted via secure video and can be accessed from anywhere in New Jersey, including North Jersey. The Merchantville clinic is only necessary if you require an in-person physical exam or chiropractic adjustment. You can manage your entire functional medicine case by video without ever traveling to the clinic.",
      },
      {
        q: "Can I get a chiropractic adjustment during my virtual functional medicine appointment?",
        a: "No. Chiropractic adjustments require physical contact and cannot be performed over video. If you need an adjustment, you must schedule a separate in-person visit at the Merchantville clinic. These two services—virtual functional medicine and in-person chiropractic care—are booked independently to ensure each is delivered with the proper tools and environment.",
      },
      {
        q: "What is the purpose of the free thirty-minute consult for New Jersey patients?",
        a: "The free consult is a fit-check to determine if your case fits Personalized Clinical Care or a Health Optimization Program. It helps decide if you need in-person services at Merchantville. This conversation clarifies your care pathway and scheduling needs before any paid treatment begins, ensuring the right model is chosen for your specific health situation.",
      },
      {
        q: "How does the local clinic in New Jersey change my access to care compared to other states?",
        a: "New Jersey is one of only two states with a physical Your Health Now clinic. This means you can receive hands-on chiropractic care locally without traveling out of state. In other states, patients must travel to PA or NJ for adjustments. Here, you can combine virtual functional medicine with local in-person adjustments, creating a more integrated and accessible hybrid care model.",
      },
      {
        q: "Does the fact that 10.2% of New Jersey adults have no health insurance affect how I book my visit?",
        a: "Coverage depends on your plan and the services involved, so it does not change how you book. The free 30-minute fit-check is the place to ask how insurance, or a lack of it, affects your options before you decide whether to continue.",
      },
      {
        q: "Is the Merchantville clinic open on weekends?",
        a: "No. The Merchantville clinic operates Monday through Friday from 7:30 AM to 8:00 PM Eastern Time. In-person exams and adjustments are scheduled within those weekday hours.",
      },
    ],
      sections: {
      available: "Care is accessible to residents across North, Central, and South Jersey via telehealth. The local Merchantville clinic serves as a physical hub for those wanting in-person services without requiring travel out of state. This dual option allows flexible access regardless of where you live within the state.",
      licensing: "Telehealth licensing rules vary by state and by provider type, and they change over time. Our team confirms licensing and scope of practice before your first visit. If you have a licensing question specific to New Jersey, ask during the free consult.",
      carePlan: "Treatment plans are personalized based on your unique history, symptoms, and health goals rather than generic protocols. Diagnostic testing is selected case-by-case to address specific root causes. The initial consult helps determine if you need Personalized Clinical Care or a structured Health Optimization Program with Dr. Lillee Chianese.",
      inPerson: "Physical examinations and chiropractic adjustments are strictly limited to our two clinic locations: Merchantville, NJ and Chalfont, PA. Video visits do not include hands-on adjustments. If you require spinal manipulation or physical exams, you must schedule a separate in-person appointment at the Merchantville office.",
      insurance: "Insurance coverage varies by provider and plan type. The initial free consult is the appropriate time to discuss insurance specifics and payment options with Dr. Chris Chianese. We do not make claims about specific insurance benefits; we clarify how billing and insurance interact during your first visit.",
    },
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    abbreviation: "PA",
    hasOffice: true,
    officeCity: "Chalfont",
    title: "Functional Medicine PA | Dr. Chianese Telehealth & Chalfont",
    metaDescription:
      "Doctor-led functional medicine in PA via secure video or our Chalfont clinic. Root-cause care and personalized protocols. Book a free 30-min consult.",
    directAnswer:
      "Pennsylvania residents access Your Health Now functional medicine through secure video consultations with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP. A physical clinic located in Chalfont serves Bucks County for exams and adjustments. Whether you live in Pittsburgh, Erie, or near Philadelphia, the free 30-minute consult helps determine if this personalized pathway fits your needs before any full visit.",
    localGuide: [
      "Pennsylvania is a large and geographically diverse state, with a single Your Health Now clinic located in Chalfont, PA, which is situated in Bucks County. The address is 350 N Main St #201, Chalfont, PA 18914. Whether you reside in Pittsburgh, Erie, Scranton, or anywhere else in Pennsylvania, you can access care through secure video consultations. The distance to Chalfont does not prevent a patient from engaging with the functional medicine pathway; it simply means that hands-on services like chiropractic adjustments are only available to those willing and able to travel to the office.",
      "The operational hours for the Chalfont clinic are Monday through Friday, from 7:30 a.m. to 8:00 p.m. Eastern time. This schedule aligns with the rest of the state, which operates entirely on Eastern time, meaning there is no need for patients to adjust their schedules for different time zones when booking appointments. The free 30-minute consult is a critical first step for any patient, regardless of where they live in Pennsylvania. This initial meeting serves as a fit check, allowing Dr. Chris Chianese to assess whether the functional medicine approach is suitable for your specific health situation before committing to a full visit.",
      "For patients in Pennsylvania, the distinction between telehealth and in-person care is clear. The video consultation handles the history review, symptom analysis, and development of a personalized care plan. If a patient requires a physical exam or a chiropractic adjustment, they must visit the Chalfont clinic. A patient who only wants the functional medicine work can stay on video for the consult, the history and symptom review, the decision about a care plan, and follow-up. The scheduling is straightforward because the entire state shares the same time zone as the clinic, simplifying the logistics of booking appointments through Jane App.",
      "The health landscape in Pennsylvania presents specific challenges that functional medicine may address. According to Census Bureau 2024 ACS data, approximately 20.4% of the population is aged 65 and older, which is slightly higher than the national average of 18.0%. Additionally, CDC's 2024 BRFSS data indicates that 13.3% of adults have doctor-diagnosed diabetes, compared to a median of 12.0% for states and DC. These figures describe Pennsylvania residents, not Your Health Now patients.",
      "Further health data reveals additional areas of focus for Pennsylvania residents. The same CDC's 2024 BRFSS survey shows that 29.8% of adults report arthritis, higher than the median of 27.2%. Asthma prevalence is also notable, with 12.0% of adults reporting current asthma, compared to a median of 10.8%. While YHN does not claim to treat these conditions at any specific rate, the data underscores the types of health pictures common in the state that patients may wish to address through personalized care plans.",
      "Mental and physical health metrics also provide context for Pennsylvania's population. Data shows 20.0% of adults report fair or poor health, exceeding the median of 18.6%. Additionally, 14.4% of adults report serious difficulty walking or climbing stairs, compared to a median of 13.4%. For residents in western Pennsylvania like Pittsburgh or Erie, the video format means functional medicine consults and follow-up do not require a drive to Bucks County.",
      "The physical clinic in Chalfont is a resource for those who prefer or require in-person interactions. Located at 350 N Main St #201, it is accessible to Bucks County residents. The phone number (609) 651-7436 is available for contact. For those outside the immediate area, the video consult remains the primary mode of engagement. The clinic's existence ensures that when physical exams or adjustments are necessary, there is a dedicated facility in Pennsylvania to facilitate these services.",
    ],
    scheduling:
      "Pennsylvania operates entirely on Eastern time, matching the Chalfont clinic's schedule of Monday-Friday, 7:30 a.m.-8:00 p.m. Eastern. No time zone conversion is needed when booking through Jane App.",
    faq: [
      {
        q: "I live in Pittsburgh or Erie; do I need to drive to Chalfont for my functional medicine consult?",
        a: "No, you do not need to travel to Chalfont for the functional medicine consultation. Dr. Chris Chianese conducts these visits via secure video. The physical clinic is available for exams and adjustments, but the core care plan development happens remotely, regardless of your location in Pennsylvania.",
      },
      {
        q: "What is the purpose of the free 30-minute consult for PA residents?",
        a: "The free 30-minute consult is a fit check. It allows you to determine if the functional medicine pathway aligns with your health goals before committing to a full visit. This applies to all Pennsylvania patients, whether they are near Chalfont or in other regions like Scranton or Pittsburgh.",
      },
      {
        q: "How do I handle scheduling if I am in western Pennsylvania?",
        a: "Scheduling is straightforward because all of Pennsylvania is on Eastern time, the same as the Chalfont clinic. You can book your appointments through Jane App without worrying about time zone differences. The clinic hours are Monday-Friday, 7:30 a.m.-8:00 p.m. Eastern.",
      },
      {
        q: "Can I get chiropractic adjustments in Pennsylvania?",
        a: "Yes, at the Chalfont clinic in Bucks County. Physical exams and chiropractic adjustments happen only at Chalfont or at our Merchantville, NJ clinic. If you require these services, you must visit the office. Functional medicine consultations, however, remain available via video to all residents.",
      },
      {
        q: "Does the health data for Pennsylvania affect how my care is managed?",
        a: "No. State figures such as arthritis or diabetes rates describe Pennsylvania's population. Your care plan is based on your own history, symptoms and goals.",
      },
      {
        q: "Is the Chalfont clinic open on weekends?",
        a: "No, the Chalfont clinic is open Monday through Friday from 7:30 a.m. to 8:00 p.m. Eastern time. If you need an in-person exam or adjustment, you must schedule it within these weekday hours.",
      },
    ],
      sections: {
      available: "Dr. Chris Chianese provides functional medicine consultations via secure video to anyone in Pennsylvania. The physical office is located in Chalfont, PA, serving as a hub for those in Bucks County who prefer in-person exams or adjustments. Residents from western or central Pennsylvania are not required to travel to the clinic; their care plan is developed entirely through remote consultation.",
      licensing: "Telehealth licensing rules vary by state and by provider type. Our team confirms licensing and scope of practice before your first visit. Call or ask during your free consult if you have questions specific to Pennsylvania.",
      carePlan: "Your personalized care plan is built around your medical history, current symptoms, and health goals. Diagnostic testing is tailored to your specific case rather than a standard panel. The approach focuses on root-cause resolution, using the functional medicine framework to address underlying drivers of health issues rather than treating symptoms in isolation.",
      inPerson: "Physical exams and chiropractic adjustments are strictly limited to the two clinic locations: Merchantville, NJ and Chalfont, PA. For Pennsylvania patients, this means Chalfont is the Pennsylvania clinic for hands-on care. Video visits handle the functional medicine assessment, while physical interventions require an in-person appointment at the Chalfont office.",
      insurance: "Insurance coverage depends on your specific plan and provider. The free 30-minute consult is the appropriate time to discuss insurance-related questions with Dr. Chris Chianese. He can guide you on how to coordinate care with your existing insurance structure, but he does not manage or guarantee coverage.",
    },
  },
  {
    slug: "florida",
    name: "Florida",
    abbreviation: "FL",
    hasOffice: false,
    title: "Functional Medicine Telehealth Florida | Dr. Chianese",
    metaDescription:
      "Florida residents: get root-cause functional medicine care via secure video visit with Dr. Chianese, IFM FMCP. Book a free 30-minute consult today.",
    directAnswer:
      "Your Health Now provides functional medicine telehealth to Florida residents through Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP. There is no YHN clinic in Florida; all visits occur via secure video. You begin with a free 30-minute consult booked through Jane App to discuss symptoms and goals.",
    localGuide: [
      "Florida residents seeking functional medicine care through Your Health Now will access services entirely via video consultations. There is no YHN office in Florida, so all interactions with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP occur remotely. The process begins with a free 30-minute consult booked through Jane App, which serves as an initial fit check rather than a diagnosis. During this session, you and Dr. Chris discuss your health history, current symptoms, and goals. This step is critical for determining whether a personalized care plan is appropriate for your case.",
      "The time zone difference across Florida affects scheduling. Most of the state, including Miami, Orlando, Tampa, Jacksonville, and Tallahassee, operates on Eastern time, matching our clinics in New Jersey and Pennsylvania. However, the western panhandle, including Pensacola and Panama City, is on Central time, one hour behind. When booking appointments, patients in these areas should subtract one hour from the standard Eastern time slots to ensure accurate timing for their video visits.",
      "Physical exams and chiropractic adjustments are not available in Florida. These services are strictly limited to our two physical clinics located at 5 W Chestnut Ave, Merchantville, NJ 08109, and 350 N Main St #201, Chalfont, PA 18914. Both clinics operate Monday through Friday from 7:30 a.m. to 8:00 p.m. Eastern time. If you are in Florida and do not plan to travel to either clinic, you should not expect any hands-on care as part of your YHN functional medicine program.",
      "Florida’s population includes a significant share of residents aged 65 and older, with Census Bureau 2024 ACS data indicating 21.8% of the state population falls into this age group, compared to 18.0% nationally. This figure describes Florida residents, not Your Health Now patients. Video consultations do not require travel within the state.",
      "Health data highlights specific challenges for Floridians. According to CDC's 2024 BRFSS, 25.0% of adults report no leisure-time physical activity in the past month, higher than the median of 21.8% for states and DC. Additionally, 7.1% of adults have COPD, compared to a median of 6.5%. These figures describe the general population and do not imply YHN treats these conditions at any specific rate.",
      "Cost barriers also affect access to care in Florida. CDC's 2024 BRFSS reports that 14.3% of adults could not see a doctor because of cost in the past 12 months, exceeding the median of 11.5%. Similarly, 10.3% of adults lack health insurance, compared to a median of 7.5%. The free 30-minute consult provides an accessible entry point for discussing care options and determining if further engagement is feasible.",
      "Scheduling appointments in Florida requires attention to local time zones. Patients in Eastern time areas can book slots matching our clinics' hours directly. Those in the Central time panhandle must adjust their booking times by subtracting one hour.",
    ],
    scheduling:
      "Most Florida is on Eastern time like our clinics; western panhandle cities (Pensacola, Panama City) are Central, so subtract one hour when booking.",
    faq: [
      {
        q: "How do I book a telehealth visit if I live in the Florida panhandle?",
        a: "You need to account for the time zone difference. The western panhandle, including Pensacola and Panama City, is on Central time, which is one hour behind Eastern time. When using the booking calendar that lists Eastern time slots, subtract one hour from the desired appointment time to ensure your video visit aligns correctly with Dr. Chris's schedule.",
      },
      {
        q: "Can I get a chiropractic adjustment if I stay in Florida?",
        a: "No, chiropractic adjustments and physical exams are not available in Florida. These services are exclusively provided at the YHN clinics in Merchantville, NJ and Chalfont, PA. If you wish to receive hands-on care, you must travel to one of these two locations. All other care for Florida patients is conducted via video.",
      },
      {
        q: "What happens during the free 30-minute consult?",
        a: "The initial consult is a fit check, not a diagnosis. You and Dr. Chris Chianese will discuss your health history, current symptoms, and goals. This conversation helps determine whether a personalized care plan makes sense for your specific case. It is a necessary step before any further engagement in the functional medicine program.",
      },
      {
        q: "Does the high percentage of retirees in Florida affect my telehealth visit?",
        a: "While Census Bureau 2024 ACS data shows 21.8% of Florida residents are aged 65+, this statistic describes the general population and does not change how your individual visit is conducted. Each visit is planned around the individual patient, and it takes place by video wherever in Florida you live.",
      },
      {
        q: "If I have cost barriers to care, can I still use YHN?",
        a: "CDC's 2024 BRFSS notes that 14.3% of Florida adults could not see a doctor due to cost. While YHN does not make insurance claims, the free 30-minute consult is an accessible starting point. You can use this initial video visit to discuss your financial situation and determine if further care options are feasible within your means.",
      },
      {
        q: "Is there any in-person component for Florida patients?",
        a: "There is no in-person component for Florida patients at a local YHN office, as none exists. All functional medicine care is delivered via secure video. The only physical clinics are in New Jersey and Pennsylvania. Therefore, any hands-on services require travel to those states, while all consultations and follow-ups remain remote.",
      },
    ],
      sections: {
      available: "Functional medicine telehealth is available to Florida residents statewide. Because there is no local YHN office, care is delivered entirely by video. This means access does not depend on proximity to a clinic, but rather on the ability to connect securely online for consultations and follow-up discussions with Dr. Chris.",
      licensing: "Licensing rules vary by state and are confirmed before the first visit. Your Health Now team ensures that any care provided complies with local regulations. We do not claim licensure in Florida; instead, we work within the legal framework applicable to telehealth services in this state.",
      carePlan: "The care plan is built around your history, symptoms, and goals. Diagnostics depend on the case. Dr. Chris Chianese reviews these details during video visits to determine if a personalized care plan makes sense for your situation. This process is tailored to individual needs rather than following a fixed protocol.",
      inPerson: "Physical exams and chiropractic adjustments are only available at our two clinics in Merchantville, NJ and Chalfont, PA. Florida patients do not receive these services locally. Any hands-on care requires traveling to one of these specific locations, as they are the only sites where such treatments are provided.",
      insurance: "Insurance coverage depends on your plan. The free 30-minute consult is where you can ask about insurance-related questions. Your Health Now does not make claims about insurance coverage in Florida. Instead, we use the initial video consultation to explore how your care needs align with available benefits or alternatives.",
    },
  },
  {
    slug: "delaware",
    name: "Delaware",
    abbreviation: "DE",
    hasOffice: false,
    title: "Functional Medicine Telehealth Delaware | Dr. Chianese",
    metaDescription:
      "Delaware residents: get root-cause functional medicine care via secure video visit with Dr. Chianese, IFM FMCP. Book a free 30-minute consult today.",
    directAnswer:
      "Your Health Now delivers personalized functional medicine care to Delaware residents through secure video consultations with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP. Since there is no physical YHN office in Delaware, every patient begins with a free 30-minute consult booked via Jane App. This initial fit check helps determine whether a customized care plan fits your specific case, without requiring you to cross state lines for the primary assessment.",
    localGuide: [
      "Delaware’s compact geography, consisting of three distinct counties—New Castle, Kent, and Sussex—creates a unique logistical landscape for healthcare. While Your Health Now does not maintain a physical office within these borders, the digital nature of functional medicine telehealth lets residents reach Dr. Chris by video. Residents in Wilmington, Dover, or the beach towns of Sussex County can access Dr. Chris Chianese’s secure video platform from their living rooms. This eliminates the need to cross state lines for the primary functional medicine assessment, allowing patients to remain in their local community while receiving specialized care.",
      "For those who later require a physical exam or chiropractic adjustment, geography plays a role in travel time. The Merchantville clinic in New Jersey sits in Camden County, just across the river from Philadelphia. For many Delaware residents, particularly those in northern New Castle County, this is the nearest option. The Chalfont office in Pennsylvania’s Bucks County lies farther north. However, these trips are optional and secondary to the telehealth model. The core functional medicine work—history taking, case review, and care plan development—occurs virtually, ensuring that distance does not hinder access to root-cause analysis.",
      "Time zone consistency simplifies scheduling for Delaware patients. The entire state observes Eastern Time, matching both YHN clinics in New Jersey and Pennsylvania. There is no time conversion required when booking an appointment through the Jane App. A 10:00 a.m. booking is 10:00 a.m. for both the patient and Dr. Chianese.",
      "The demographic profile of Delaware presents specific challenges that functional medicine can address. According to Census Bureau 2024 ACS data, 21.7% of the state’s population is aged 65 or older, notably higher than the national average of 18.0%. This figure describes Delaware residents, not Your Health Now patients.",
      "Cardiometabolic health indicators in Delaware highlight areas where personalized care can make a difference. The CDC's 2024 BRFSS reports that 13.2% of Delaware adults have doctor-diagnosed diabetes, exceeding the median of 12.0% for states and DC. Additionally, obesity rates stand at 36.6%, compared to the 34.2% median of states and DC.",
      "Mobility and joint health are also prominent concerns. CDC's 2024 BRFSS data indicates that 30.8% of Delaware adults report arthritis, higher than the median of 27.2%. Coupled with 13.6% experiencing serious difficulty walking or climbing stairs (median 13.4%), this points to a significant portion of the population dealing with physical limitations. For patients anywhere in the state, video visits mean the consult and care planning do not require a trip, while hands-on adjustments remain in-person at the clinics.",
      "Mental health and stroke risk further illustrate the complexity of Delaware’s health landscape. Data shows 4.5% of adults have ever had a stroke (median 3.4%), and 16.1% report 14+ days of poor mental health in the past month (median 15.6%). Your own care plan depends on your history, symptoms and goals, not on state averages.",
    ],
    scheduling:
      "Delaware observes Eastern Time, matching both YHN clinics. No time conversion is needed; bookings align directly with the clinic's operating hours.",
    faq: [
      {
        q: "How does booking a consult work for Delaware residents in different counties?",
        a: "Whether you live in New Castle, Kent, or Sussex County, the booking process is identical. You use the Jane App to schedule a free 30-minute consult with Dr. Chris Chianese. Because Delaware is on Eastern Time like the clinics, your scheduled time is exact and requires no adjustment for time zones.",
      },
      {
        q: "Do I need to travel to New Jersey or Pennsylvania for my first visit?",
        a: "No. Your first visit is a secure video consult conducted remotely. While Merchantville in NJ is physically closer for many Delaware patients than Chalfont in PA, you do not need to go there to start your functional medicine care. In-person exams are only an optional later step.",
      },
      {
        q: "What happens during the free 30-minute consult?",
        a: "This initial visit is a fit check, not a diagnosis. Dr. Chris Chianese reviews your case to determine if a personalized functional medicine plan is appropriate. You discuss your specific history and goals during this time, helping to shape the direction of any subsequent care without committing to a full program immediately.",
      },
      {
        q: "How does Delaware's high percentage of older adults affect my care?",
        a: "With 21.7% of Delaware's population aged 65+ (Census Bureau 2024 ACS). That describes the state, not any one patient. The functional medicine consult, case review and follow-up can all happen by video from home.",
      },
      {
        q: "Can functional medicine help with the high diabetes and obesity rates in Delaware?",
        a: "CDC's 2024 BRFSS data shows Delaware has higher-than-median rates for diabetes (13.2%) and obesity (36.6%). Those figures describe Delaware adults. If metabolic health is part of your concern, raise it on the free consult so it can be considered alongside your own history and goals.",
      },
      {
        q: "If I have arthritis or mobility issues, is telehealth easier than a clinic visit?",
        a: "Yes, potentially. With 30.8% of Delaware adults reporting arthritis (CDC's 2024 BRFSS), navigating to a physical clinic can be difficult. Telehealth removes the travel barrier for the initial assessment and planning phases. You can receive care guidance from home, reserving physical adjustments for when they are strictly necessary at the clinics.",
      },
    ],
      sections: {
      available: "Functional medicine telehealth is available to adults living in New Castle, Kent, and Sussex Counties. Whether you reside near Wilmington or along the coastal communities of Sussex County, access to Dr. Chris Chianese’s secure video platform remains equal. The service covers all three counties without geographic restrictions for the virtual consults.",
      licensing: "Licensing regulations vary by state and profession. Before initiating any consultation, the YHN team confirms that professional licensing requirements are met for the patient’s location and the provider’s scope of practice. No claims are made regarding licensure in Delaware; instead, verification ensures compliance with applicable standards before care begins.",
      carePlan: "Care plans are constructed from your personal history, current symptoms, and health goals. Diagnostics and recommendations depend entirely on your individual case rather than a standard protocol. For older adults or those managing complex conditions like diabetes or arthritis, the approach adjusts to your unique physiology and lifestyle factors identified during the consult.",
      inPerson: "Physical examinations and chiropractic adjustments are exclusively performed at YHN’s two clinics: Merchantville, NJ (Camden County) and Chalfont, PA (Bucks County). Delaware patients do not need to travel for the functional medicine assessment. If hands-on care is desired later, Merchantville is generally nearer for most Delaware residents than Chalfont.",
      insurance: "Insurance coverage depends on your specific health plan and provider policies. The free 30-minute consult serves as the entry point where you can discuss insurance-related questions with Dr. Chris Chianese. No assumptions are made about your coverage; the team addresses reimbursement and access issues based on your personal circumstances during the visit.",
    },
  },
  {
    slug: "vermont",
    name: "Vermont",
    abbreviation: "VT",
    hasOffice: false,
    title: "Functional Medicine Telehealth Vermont | Dr. Chianese",
    metaDescription:
      "Vermont residents: get root-cause functional medicine care via secure video visit with Dr. Chianese, IFM FMCP. Book a free 30-minute consult today.",
    directAnswer:
      "Vermont residents can build a functional medicine relationship with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP through video visits—no office in Vermont is needed. The first step is a free 30-minute consultation booked through Jane App to review symptoms and decide whether a personalized plan fits. Every visit, from intake through follow-up, runs by secure video; physical exams and adjustments remain at the two YHN clinics.",
    localGuide: [
      "Vermont's geography shapes how care works here more than almost any other factor. The state sits at the northern edge of both YHN clinics, and reaching Merchantville, NJ or Chalfont, PA from much of Vermont means several hours on the road in each direction. For a patient managing arthritis pain, winter weather, or limited mobility, that distance is not a minor inconvenience—it can be the difference between following through on an in-person recommendation and skipping it entirely. Video visits remove that barrier completely. The functional medicine relationship with Dr. Chris Chianese—intake, symptom review, care-plan decisions, and every follow-up—runs through secure video from wherever you are in Vermont.",
      "Vermont runs on Eastern time, the same clock as both clinics, which means scheduling a video visit fits naturally into a normal day. If you are online at 10:00 a.m. in Montpelier, Dr. Chris is available at the same hour in New Jersey or Pennsylvania.",
      "Vermont's population skews older than most of the country. According to Census Bureau 2024 ACS data, 22.9 percent of Vermonters are age 65 or older, compared with 18.0 percent nationally. For many Vermont patients, functional medicine is not about optimizing peak performance—it is about maintaining function, reducing pain, and preserving independence well into later decades. Dr. Chris tailors every plan around what the patient actually needs right now, whether that means addressing joint inflammation, supporting cognitive health, or simply finding a sustainable path through a cluster of age-related symptoms.",
      "The health profile across Vermont tells a mixed story: some numbers beat national benchmarks, while others run higher. CDC's 2024 BRFSS reports that 30.0 percent of Vermont adults have been diagnosed with arthritis, above the 27.2 percent median for all states and D.C. Current asthma affects 12.2 percent of Vermonters versus a 10.8 percent median. Meanwhile, Vermont outperforms on several measures—only 8.9 percent of adults have doctor-diagnosed diabetes (median 12.0), obesity runs at 29.0 percent against a 34.2 percent median, and just 4.7 percent lack health insurance compared with a 7.5 percent national median. Vermonters are also more active than average: 16.0 percent report no leisure-time physical activity in the past month, well below the 21.8 percent median.",
      "Mental health is one area where Vermont runs above the median. CDC's 2024 BRFSS shows that 26.4 percent of Vermont adults have ever been diagnosed with depression, compared with a 22.0 percent median across states and D.C. These state-level figures describe the population, not any individual patient or YHN caseload, but they offer useful context for understanding why functional medicine—addressing nutrition, sleep, stress physiology, and root causes alongside conventional care—resonates with people living here. When joint pain, mood, and respiratory health overlap in the same patient, a coordinated plan that looks at all of them together is often more useful than managing each symptom in isolation.",
      "Winter is not optional in Vermont, and it changes the practical reality of travel. From December through March, two-lane roads through the Green Mountains carry snow, ice, and reduced daylight. For a patient who already has arthritis making movement difficult, the idea of driving three-plus hours to New Jersey for a single appointment is genuinely prohibitive. Video visits sidestep every one of those obstacles. You can attend your consult from your living room in January without factoring in road conditions, travel time, or weather delays.",
      "If you do want an in-person component—perhaps a physical exam or a chiropractic adjustment—that would require a separate trip to Merchantville, NJ or Chalfont, PA. YHN does not bundle travel into the Vermont care plan by default. During your free 30-minute consult, tell Dr. Chris if in-person visits are realistic for you or if they are off the table entirely, so the care plan stays within what video can deliver. Both clinics operate Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern time.",
    ],
    scheduling:
      "Vermont shares the Eastern time zone with both YHN clinics, so video visits slot into your calendar without any time-zone conversion. Appointments are available Monday through Friday between 7:30 a.m. and 8:00 p.m. Eastern.",
    faq: [
      {
        q: "How do I book the free 30-minute consult?",
        a: "Book directly through Jane App, YHN's online scheduling platform. The consult is a conversation—not a diagnosis—where you and Dr. Chris review your symptoms, history, and goals to determine whether functional medicine is the right fit for your situation. There is no charge for this first meeting, and Vermont residents book the same way patients in every other state do.",
      },
      {
        q: "I live in a very rural part of Vermont. Does distance affect my care?",
        a: "No. A remote address does not change what you receive by video or limit your access to Dr. Chris's practice. Every functional medicine visit—initial consult through ongoing follow-up—is conducted by secure video, so whether you are in Stowe or a small community along the Connecticut River, the experience is identical.",
      },
      {
        q: "With Vermont's older population, is functional medicine only for younger patients?",
        a: "Not at all. Census Bureau 2024 ACS data shows that nearly a quarter of Vermonters are 65 or older, and functional medicine addresses the full spectrum of health concerns at any age. For many older adults the focus is on reducing pain, improving mobility, managing multiple symptoms together, and supporting quality of life—goals that Dr. Chris builds into each personalized plan.",
      },
      {
        q: "Can I get a chiropractic adjustment without traveling to New Jersey or Pennsylvania?",
        a: "Chiropractic adjustments are performed in person only at YHN's clinics in Merchantville, NJ and Chalfont, PA. If you live in Vermont and want an adjustment, that requires planning a separate trip. Your functional medicine care plan by video does not depend on in-person visits—during the free consult you can discuss whether adding travel is worthwhile for your goals.",
      },
      {
        q: "Vermont has high rates of depression. Can functional medicine address mental health?",
        a: "Functional medicine looks at the biological, nutritional, and lifestyle factors that influence mood and cognition alongside conventional care. CDC's 2024 BRFSS reports that 26.4 percent of Vermont adults have been diagnosed with depression—above the 22.0 percent national median. Dr. Chris evaluates all contributing factors during the intake process and builds a plan that may include nutritional support, sleep optimization, and stress-management strategies tailored to your case.",
      },
      {
        q: "What if I want labs or other testing—do I need to travel for blood work?",
        a: "Diagnostics depend on your case. If testing is appropriate, Dr. Chris explains what is needed and how it would be arranged during the consult or a follow-up visit. You do not need to travel to a YHN clinic in New Jersey or Pennsylvania for the functional medicine visits themselves, which take place by video.",
      },
    ],
      sections: {
      available: "Every Vermont ZIP code—whether you are in Burlington, Barre, or a road town near the Canadian border—is within reach of Dr. Chris Chianese's video practice. Functional medicine visits are delivered entirely by secure video and work the same way no matter how remote your address. There is no YHN office inside Vermont, so distance from New Jersey or Pennsylvania does not limit what you receive through telehealth.",
      licensing: "Licensing requirements for telehealth vary across states and change over time. Before your first visit, Dr. Chianese's team verifies the credentials needed to serve you in Vermont. This page does not claim a specific licensure status for Vermont.",
      carePlan: "Your personalized care plan grows out of a detailed review of symptoms, medical history, lifestyle, and goals—not a one-size-fits-all protocol. Diagnostics are ordered only when they serve the case at hand. Every element is tailored to what Dr. Chris identifies as the root drivers of your health picture.",
      inPerson: "Physical exams and chiropractic adjustments take place exclusively at YHN's two clinics: 5 W Chestnut Ave in Merchantville, NJ 08109, and 350 N Main St #201 in Chalfont, PA 18914. Both are open Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. If you live in Vermont and ever want an in-person component added to your care, that trip would need to be planned separately from your video visits.",
      insurance: "Insurance coverage for functional medicine telehealth depends on your individual plan, and policies vary widely. The free 30-minute consult is the right place to raise coverage questions—Dr. Chris's team can help you understand what to expect before any paid services begin. No specific insurance claim or guarantee is made on this page.",
    },
  },
  {
    slug: "arizona",
    name: "Arizona",
    abbreviation: "AZ",
    hasOffice: false,
    title: "Functional Medicine Telehealth Arizona | Dr. Chianese",
    metaDescription:
      "Arizona residents: get root-cause functional medicine care via secure video visit with Dr. Chianese, IFM FMCP. Book a free 30-minute consult today.",
    directAnswer:
      "Your Health Now delivers functional medicine telehealth to Arizona residents through Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP. There is no YHN clinic in Arizona—every appointment takes place by secure video. Your first step is a free thirty-minute consultation where you and Dr. Chris discuss symptoms and whether a personalized plan makes sense.",
    localGuide: [
      "Arizona is a large state with three distinct time situations, and getting the clock right matters when scheduling telehealth. Most of Arizona—including Phoenix, Tucson, Sedona, and Flagstaff—remains on Mountain Standard Time year-round and does not participate in daylight saving time. YHN's clinics in New Jersey and Pennsylvania observe Eastern time with seasonal shifts. That means the gap between your local clock and ours changes with the calendar: three hours in summer months (when the East springs forward) and two hours during winter. A 9:00 a.m. Eastern appointment falls at 6:00 a.m. Phoenix time in July but 7:00 a.m. in December.",
      "The Navajo Nation is the exception within Arizona. The Nation voluntarily observes daylight saving time, so its clock tracks Mountain Daylight Time during summer months while the rest of the state stays on Mountain Standard Time. If you live on or near the Navajo Nation, the Nation is two hours behind Eastern in summer and two hours behind in winter. Double-check which clock applies to your community before booking.",
      "Arizona's population skews older than the national average. According to Census Bureau 2024 ACS data, 19.7 percent of Arizona residents are age sixty-five or older, compared with eighteen percent nationwide. That older share matters for telehealth access because many seniors manage multiple chronic conditions and may find it easier to consult from home than to drive long distances to a specialist. For someone in Kingman or Winslow, a video visit removes hours of highway travel.",
      "Health challenges are widespread across the state. CDC's 2024 BRFSS reports that eleven and a half percent of Arizona adults have doctor-diagnosed diabetes—a figure slightly below the twelve percent median across all states and D.C. At the same time, twenty percent one-tenth of Arizona adults rate their own health as fair or poor, which exceeds the eighteen point six percent national median. These numbers describe the state population broadly; they are not specific to YHN patients.",
      "Cost and coverage barriers also shape who gets care in Arizona. CDC's 2024 BRFSS shows that 9.6 percent of Arizona adults lack health insurance, above the seven point five percent median. Additionally, thirteen point one percent of Arizona adults reported they could not see a doctor because of cost in the past twelve months—again higher than the eleven point five percent national median. For residents facing these obstacles, telehealth can lower one barrier by eliminating travel expenses and time off work, though it does not replace insurance coverage questions that should be addressed during your free consult.",
      "Seasonal residents add another layer. Some people split their year between Arizona and other states, such as winter residents from the Midwest and Northeast. If you move between time zones mid-year, simply note which clock you are on when booking. YHN's scheduling team works across Eastern hours (7:30 a.m. to 8:00 p.m., Monday through Friday) and can help find a slot that fits wherever you are at the time of your appointment.",
      "There is no physical YHN office anywhere in Arizona, and routine functional medicine care does not involve a trip to New Jersey or Pennsylvania. What telehealth covers: the initial consult, your full history review, symptom discussion, goal-setting, the decision about whether a personalized program fits your situation, and ongoing follow-up with Dr. Chris. Physical exams and chiropractic adjustments remain in-person services available only at the Merchantville and Chalfont clinics. For most Arizona patients, the video format is sufficient for the diagnostic conversations and plan-building that functional medicine involves.",
    ],
    scheduling:
      "Most of Arizona—including Phoenix and Tucson—stays on Mountain Standard Time all year, placing you two hours behind Eastern in winter and three hours behind in summer. The Navajo Nation observes daylight saving time, so it is two hours behind Eastern in both summer and winter.",
    faq: [
      {
        q: "What time should I look for a video visit if I live near the Navajo Nation?",
        a: "The Navajo Nation observes daylight saving time, unlike most of Arizona. During summer months the Nation is on Mountain Daylight Time, which is two hours behind Eastern. In winter it returns to Mountain Standard Time, two hours behind Eastern. When booking through Jane App, confirm which clock your community follows so your appointment lands at a time you are actually awake.",
      },
      {
        q: "I am sixty-eight and live in a rural part of Arizona with no nearby specialist. Can I still get functional medicine care?",
        a: "Yes. Video visits connect you with Dr. Chris regardless of how remote your address is. About 19.7 percent of Arizona residents are age sixty-five or older per Census Bureau 2024 ACS data, and telehealth was designed in part to serve people who would otherwise face long drives for specialty consultations.",
      },
      {
        q: "Does my insurance have to cover the first visit?",
        a: "No. The initial thirty-minute consultation is free—it exists so you and Dr. Chris can determine whether personalized functional medicine is the right fit before any billing begins. If ongoing care makes sense, the team can discuss your specific insurance situation at that point.",
      },
      {
        q: "I have diabetes and want to address it with functional medicine. Is that something Dr. Chris works on via telehealth?",
        a: "Dr. Chris reviews your full health picture—history, lab work, symptoms, and goals—during the consult and follow-up visits. CDC's 2024 BRFSS reports eleven and a half percent of Arizona adults have diagnosed diabetes. Whether a personalized plan is appropriate for your situation is determined during the free consultation based on your individual labs and health context.",
      },
      {
        q: "Can I get a physical exam or chiropractic adjustment without traveling to New Jersey or Pennsylvania?",
        a: "Not at this time. Physical exams and spinal adjustments are offered only at YHN's two offices in Merchantville, NJ and Chalfont, PA. All other aspects of functional medicine—consultations, history and symptom review, care planning and follow-up—are available by video to Arizona patients.",
      },
      {
        q: "I am a seasonal resident who splits time between Arizona and another state. Will my appointments be complicated?",
        a: "Not really. Book through Jane App and note which time zone you are in at the time of your appointment. YHN operates Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern, so there is a wide window to find a slot that works whether you are on Mountain Standard Time, Mountain Daylight Time, or another zone entirely.",
      },
    ],
      sections: {
      available: "Arizona residents can book functional medicine telehealth appointments with Dr. Chris Chianese wherever they are—Phoenix, Tucson, Flagstaff, the Navajo Nation, or a rural community without easy access to specialists. Every appointment is conducted by secure video from YHN's two physical clinics in Merchantville, New Jersey and Chalfont, Pennsylvania.",
      licensing: "Telehealth licensing requirements differ across states and can change over time. Before your first appointment, the YHN team confirms licensing and scope of practice for Arizona. We do not assume licensure; the check happens before your first visit.",
      carePlan: "Your personalized care plan takes shape during the free consult: Dr. Chris reviews what you have been experiencing, your medical background, and what you want to accomplish. From there, diagnostics and recommendations depend on your specific situation—there is no one-size-fits-all protocol applied to every Arizona patient.",
      inPerson: "Physical exams and chiropractic adjustments are available only at YHN's offices in Merchantville, NJ (5 W Chestnut Ave, 08109) and Chalfont, PA (350 N Main St #201, 18914). Arizona does not have a YHN location. If hands-on care is ever part of your plan, travel to one of those two clinics would be necessary.",
      insurance: "Whether insurance covers functional medicine telehealth depends on your individual plan. The free thirty-minute consult is the right place to raise coverage questions—Dr. Chris and the team can help you understand what to expect before you commit to ongoing care.",
    },
  },
  {
    slug: "idaho",
    name: "Idaho",
    abbreviation: "ID",
    hasOffice: false,
    title: "Functional Medicine Telehealth Idaho | Dr. Chianese",
    metaDescription:
      "Idaho residents: get root-cause functional medicine care via secure video visit with Dr. Chianese, IFM FMCP. Book a free 30-minute consult today.",
    directAnswer:
      "Idaho stretches from the Oregon border straight down to Nevada and Utah, but there is no Your Health Now clinic anywhere in the state. Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP, conducts every visit by secure video. The first step is a free 30-minute consult through Jane App—a fit check to see whether personalized clinical care makes sense for you.",
    localGuide: [
      "Idaho looks like one state on a map, but it runs on two clocks. Southern Idaho—Boise, Nampa, Caldwell, Twin Falls, Pocatello, Idaho Falls—sits on Mountain Time. Northern Idaho—Coeur d'Alene, Post Falls, Sandpoint, Lewiston—sits on Pacific Time. Your Health Now's clinics in New Jersey and Pennsylvania run on Eastern Time. That means a patient in Boise is two hours behind our schedule. A patient in Coeur d'Alene is three hours behind. Before you book, convert the time so your video visit lands at an hour that works for your day.",
      "The second challenge is distance. Idaho is one of the most rural states in the country—long stretches of mountain and valley between population centers. A patient in Sandpoint and a patient in Boise are separated by hundreds of miles, with very different access to specialists, labs, and pharmacies. Telehealth levels that geographic gap for the consultation itself. You do not need to drive three hours to talk to Dr. Chris about lab results or adjust your care plan. But if your plan eventually calls for a physical exam or a chiropractic adjustment, that means traveling to Merchantville, NJ or Chalfont, PA—there is no middle ground.",
      "What makes this state's health picture worth paying attention to? According to CDC's 2024 BRFSS data, 9.3% of Idaho adults have doctor-diagnosed diabetes, which is below the national median of 12.0% across states and D.C.—a point in the state's favor. But other numbers tell a different story. Stroke prevalence sits at 2.5%, also below the 3.4% median. COPD affects 5.0% of Idaho adults versus a 6.5% median. On those metrics, Idaho looks better than average.",
      "The picture shifts when you look at how people experience their health day to day. Fourteen percent of Idaho adults report 14 or more days of poor physical health in the past month—above the 13.0% median for states and D.C. That means a meaningful share of people are spending weeks at a time feeling physically limited, not just having an occasional bad day. Meanwhile, 8.7% of Idaho adults have no health insurance, which is higher than the 7.5% median—suggesting that cost barriers may keep people from seeking care before problems compound.",
      "These numbers describe Idaho's population as a whole; they do not predict any individual outcome or reflect YHN patient data. But they paint a state where chronic conditions exist below national averages while daily physical health and access-to-care gaps run above them—precisely the pattern functional medicine tries to address at the root.",
      "Census Bureau 2024 ACS data shows that 17.8% of Idaho's population is age 65 or older, slightly below the U.S. figure of 18.0%. Aging populations tend to accumulate chronic conditions, and in a state where many communities sit far from major medical centers, the distance between needing care and receiving it can be significant. That is the practical gap telehealth closes for the consultation piece.",
      "Booking works through Jane App. Your first appointment is always a free 30-minute consult with Dr. Chris—a conversation about what brought you here and whether personalized clinical care is the right fit. From there, if both sides agree to move forward, ongoing visits happen by secure video on a schedule that accounts for your time zone and Dr. Chris's Eastern Time availability.",
    ],
    scheduling:
      "Southern Idaho (Boise, Nampa, Twin Falls, Pocatello) is on Mountain Time—two hours behind our Eastern-time clinics. Northern Idaho (Coeur d'Alene, Sandpoint, Lewiston) is on Pacific Time—three hours behind. Convert before you book so your video appointment lands at a time that works for your day.",
    faq: [
      {
        q: "I live in rural Idaho and driving to a specialist takes hours. Does telehealth still cover the full visit?",
        a: "The consultation itself is fully covered by secure video—symptom review, lab discussion, care-plan adjustments all happen without travel. What telehealth cannot replace is a physical exam or chiropractic adjustment; those require a trip to our Merchantville, NJ or Chalfont, PA clinic. For many Idaho patients, reducing routine in-person visits is the main practical benefit.",
      },
      {
        q: "What time should I book my video visit from Boise versus Coeur d'Alene?",
        a: "Boise and southern Idaho run on Mountain Time—two hours behind Eastern. Coeur d'Alene and northern Idaho run on Pacific Time—three hours behind Eastern. If Dr. Chris's clinic opens at 7:30 a.m. Eastern, that is 5:30 a.m. for you in Boise or 4:30 a.m. in Coeur d'Alene. Check the conversion before booking so your slot falls within a realistic part of your day.",
      },
      {
        q: "What actually happens during the free 30-minute consult?",
        a: "It is a fit check, not a diagnosis. Dr. Chris learns what symptoms or health concerns brought you to functional medicine, reviews your history, and asks what outcomes matter most to you. Together you decide whether a personalized clinical care plan makes sense.",
      },
      {
        q: "Idaho has a higher uninsured rate than the national median. Can I still see Dr. Chris without insurance?",
        a: "CDC's 2024 BRFSS shows 8.7% of Idaho adults lack health insurance, above the 7.5% median for states and D.C. Whether telehealth visits are covered under your specific plan depends on your policy. The free 30-minute consult is the right time to ask—Dr. Chris's team can help you understand what your benefits cover before any paid appointment is booked.",
      },
      {
        q: "Is there any way to get an in-person exam without flying to New Jersey or Pennsylvania?",
        a: "Not through Your Health Now. Physical exams and chiropractic adjustments happen only at our two clinics—Merchantville, NJ and Chalfont, PA. If your care plan eventually requires hands-on work, travel is necessary. Most of the functional medicine work, including follow-up, can stay on video.",
      },
      {
        q: "Fourteen percent of Idaho adults report 14+ poor physical health days per month. Is functional medicine suited for people already managing a chronic condition?",
        a: "CDC's 2024 BRFSS data shows 14% of Idaho adults experience frequent poor physical health days—above the 13% national median. Functional medicine takes the approach that persistent symptoms deserve root-cause investigation rather than symptom management alone. Whether Dr. Chris's plan fits your situation is exactly what the free consult determines—not a guess, but a direct conversation about your case.",
      },
    ],
      sections: {
      available: "Every Idaho resident can book a telehealth visit with Dr. Chris Chianese regardless of which county they live in. Whether you are in Kootenai County, Ada County, or somewhere along the middle stretches of Highway 95, the video platform works the same way. There is no YHN building in Boise or Sandpoint to walk into—access is entirely through secure video.",
      licensing: "Telehealth licensing rules shift from state to state, and Dr. Chianese's team verifies current licensure requirements for Idaho before any first appointment is confirmed. Nothing is assumed. If there is a gap in coverage for your situation, the team will let you know during scheduling rather than after you have set aside time for a visit.",
      carePlan: "Dr. Chris builds each plan from scratch: what symptoms brought you here, what your history shows, and what you actually want to feel or achieve. Lab work or other diagnostics may follow when the case calls for it. There is no template copied forward from another patient—every recommendation reflects your specific picture.",
      inPerson: "Physical exams and chiropractic adjustments happen only at YHN's two offices: 5 W Chestnut Ave in Merchantville, NJ, and 350 N Main St #201 in Chalfont, PA. Both operate Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. If your care plan eventually includes an in-person component, travel to one of those clinics is required.",
      insurance: "Whether insurance applies to your telehealth sessions depends on your specific plan and benefits. The free 30-minute consult is the right moment to ask about coverage, because Dr. Chris's team can help you understand what your policy does and does not cover before any paid visit is scheduled.",
    },
  },
  {
    slug: "washington",
    name: "Washington",
    abbreviation: "WA",
    hasOffice: false,
    title: "Functional Medicine Telehealth Washington | Dr. Chianese",
    metaDescription:
      "Washington State residents: get root-cause functional medicine care via secure video visit with Dr. Chianese, IFM FMCP. Book a free 30-min consult.",
    directAnswer:
      "Your Health Now provides functional medicine care by video to people living in Washington State. Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP leads every visit — from the free 30-minute consult to follow-up. There is no YHN clinic in Washington; all appointments are virtual. If you meant Washington, D.C., that is a separate telehealth page with different scheduling details.",
    localGuide: [
      "One of the most common mix-ups in telehealth booking involves two very different places that share a name. This page is for Washington State — the Pacific Northwest state north of Oregon, home to Seattle, Spokane, Vancouver, and everything between the Cascades and the coast. If you live in Washington, D.C., on the East Coast near Maryland and Virginia, this is not your page; use the dedicated Washington, D.C. telehealth page instead. The two locations share a name but sit on opposite sides of the country, with different time zones and entirely separate scheduling considerations.",
      "Washington State runs on Pacific Time year-round — three hours behind Eastern Time. A 4:00 p.m. Eastern appointment slot translates to 1:00 p.m. Pacific. This conversion is identical whether you are in Seattle, Tacoma, or Spokane. Unlike Idaho, where the panhandle sits on Pacific Time but the rest of the state observes Mountain Time, Washington has a single time zone from end to end. When booking through Jane App, double-check that the appointment time displayed matches your local clock. If the platform shows Eastern Time, subtract three hours to find your actual start time.",
      "There is no Your Health Now clinic in Washington State. Every part of the functional medicine process — the free 30-minute consult, the full evaluation, any diagnostic review, and follow-up visits — is conducted by secure video. If you need a physical examination or a chiropractic adjustment, those services are available only at YHN's two offices: 5 W Chestnut Ave in Merchantville, New Jersey (phone: 856-532-2063) and 350 N Main St #201 in Chalfont, Pennsylvania (phone: 609-651-7436). Both clinics operate Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern.",
      "Washington State's health profile differs from the national picture in ways that may feel relevant depending on what you are dealing with. According to CDC's 2024 BRFSS data, about 31.5 percent of adults in Washington report obesity (BMI 30 or above), which is actually below the median rate across all states and D.C. at 34.2 percent. At the same time, depression has been diagnosed in roughly 24.6 percent of Washington adults — higher than the 22.0 percent median. These are population-level figures describing the state as a whole; they do not predict outcomes for any individual patient or describe YHN's caseload.",
      "Mental health burden in Washington also shows up in day-to-day functioning data. CDC's 2024 BRFSS reports that 16.3 percent of Washington adults experienced 14 or more days of poor mental health in the past month, slightly above the national median of 15.6 percent. On the physical-health side, 7.9 percent of adults report being current smokers — well below the 11.6 percent median — and COPD affects about 4.7 percent of adults, also lower than the 6.5 percent median. None of these numbers describe YHN patients specifically; they simply give context about health patterns across the state.",
      "Geography within Washington State can shape access to care in ways worth noting. The Cascade Range divides the western side — where Seattle, Tacoma, and Everett sit — from the eastern side, which includes Spokane, Yakima, and Tri-Cities. Both sides share Pacific Time, so scheduling is straightforward regardless of where you live. If you ever need an in-person physical exam or adjustment at one of YHN's two clinics in New Jersey or Pennsylvania, that means a cross-country trip.",
      "To get started, book the free 30-minute consult through Jane App. That first conversation is a fit check — not a diagnosis — where Dr. Chris reviews your situation and determines whether personalized functional medicine is the right path for you. From there, any care plan is built around your specific history, symptoms, and goals, with diagnostic testing ordered only when clinically appropriate for your case.",
    ],
    scheduling:
      "All of Washington State observes Pacific Time — three hours behind Eastern. A 4:00 p.m. Eastern booking is 1:00 p.m. for you, whether you live on the coast or east of the Cascades.",
    faq: [
      {
        q: "Is this page for Washington, D.C. or Washington State?",
        a: "This page covers Washington State only — the Pacific Northwest state. If you live in the District of Columbia near Maryland and Virginia, please visit the separate Washington, D.C. telehealth page. The two locations are on opposite sides of the country and observe different time zones.",
      },
      {
        q: "What time should I expect my appointment if I live in Seattle or Spokane?",
        a: "Washington State is entirely on Pacific Time, three hours behind Eastern. If a slot is listed as 4:00 p.m. Eastern, your local start time is 1:00 p.m. Pacific. This applies everywhere in the state — Seattle, Spokane, Tacoma, Yakima — because there is no second time zone within Washington.",
      },
      {
        q: "Can I get a physical exam or chiropractic adjustment without traveling?",
        a: "Not at this time. Physical exams and adjustments are available only at YHN's clinics in Merchantville, New Jersey and Chalfont, Pennsylvania. Washington State patients who need hands-on care would need to travel to one of those locations.",
      },
      {
        q: "What happens during the free 30-minute consult?",
        a: "The consult is a fit check — not a diagnosis. Dr. Chris reviews your health background, current symptoms, and what you hope to accomplish, then lets you know whether personalized functional medicine is appropriate for your situation. You also have the chance to ask about insurance coverage during this call.",
      },
      {
        q: "Does Washington State have higher rates of depression than most of the country?",
        a: "CDC's 2024 BRFSS data shows that roughly 24.6 percent of Washington adults have been diagnosed with depression, compared to a median of 22.0 percent across all states and D.C. Additionally, 16.3 percent of adults reported 14 or more days of poor mental health in the past month, slightly above the national median. These are population figures for the state, not YHN patient statistics.",
      },
      {
        q: "Is telehealth functional medicine available everywhere in Washington, from the coast to eastern regions?",
        a: "Yes. Video visits with Dr. Chris are open to Washington State residents across the entire state — western Washington near the Pacific, central regions near the Cascades, and eastern cities like Spokane. Because all of Washington shares Pacific Time, scheduling is uniform regardless of where you live.",
      },
    ],
      sections: {
      available: "Washington State residents can book functional medicine video visits with Dr. Chris Chianese across the entire state — Seattle, Spokane, Tacoma, the Olympic Peninsula, or anywhere in between. The program covers nine locations nationwide: New Jersey, Pennsylvania, Florida, Delaware, Vermont, Arizona, Idaho, Washington State, and Washington, D.C.",
      licensing: "Telehealth licensing requirements differ from one state to another. Before your first appointment is confirmed, Dr. Chris and the YHN team verify that every regulatory requirement for Washington State is met. No assumption is made about licensure status until that check is complete — you will know before the visit, not after.",
      carePlan: "Your personalized plan takes shape from a careful review of your health background, present symptoms, and what you want to achieve. Any diagnostic testing ordered depends entirely on your individual situation — there is no standard lab panel applied to every patient. The free 30-minute consult is where that conversation begins.",
      inPerson: "Physical examinations and chiropractic adjustments take place only at the two YHN clinics: 5 W Chestnut Ave, Merchantville, NJ 08109 and 350 N Main St #201, Chalfont, PA 18914. Both operate Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. If you are in Washington State and need hands-on care, travel to one of these locations is required.",
      insurance: "Insurance coverage for telehealth functional medicine depends on your specific plan. There is no blanket answer that applies to every Washington State policy. Bring insurance questions to the free 30-minute consult so the team can help you understand what your plan covers before committing to ongoing care.",
    },
  },
  {
    slug: "washington-dc",
    name: "Washington, D.C.",
    abbreviation: "DC",
    hasOffice: false,
    title: "Functional Medicine Telehealth Washington DC | Dr. Chianese",
    metaDescription:
      "Washington DC residents: get root-cause functional medicine care via secure video visit with Dr. Chianese, IFM FMCP. Book a free 30-minute consult.",
    directAnswer:
      "Functional medicine in the District of Columbia is delivered by telehealth through Your Health Now, led by Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP. No YHN office operates inside D.C.—every appointment takes place via secure video. The process begins with a free 30-minute consultation, booked through Jane App, to review your symptoms and objectives before any care plan is proposed.",
    localGuide: [
      "This page serves residents of the District of Columbia—a federal district, not a state. If you live in Maryland or Virginia but work inside D.C., this telehealth service is not available to you through YHN. Neither Maryland nor Virginia appears on the nine-jurisdiction telehealth list. Washington State, three time zones away, has its own separate page and should not be confused with the District.",
      "The District runs on Eastern time, identical to the clock at both YHN clinics in Merchantville, NJ and Chalfont, PA. When you book a video visit, the appointment time you see is the same time displayed on your phone or wall clock at home. No mental math, no daylight-saving confusion beyond what you already manage daily.",
      "One demographic detail that sets D.C. apart from most states: its population skews younger. According to Census Bureau 2024 ACS data, only 12.9 percent of District residents are aged 65 or older, compared with 18.0 percent nationally. That means a large share of D.C. adults fall into working-age brackets—professionals in their thirties, forties, and fifties who may be navigating early metabolic shifts, stress-related symptoms, or preventive health questions rather than managing long-standing chronic disease.",
      "Health data from CDC's 2024 BRFSS illustrates both strengths and gaps in the District's population-level profile. On one hand, D.C. adults report lower rates of several conditions than the median across all states plus D.C.: obesity affects 25.5 percent of adults here versus a 34.2 percent median; no leisure-time physical activity sits at 13.9 percent against a 21.8 percent median; and doctor-diagnosed diabetes is reported by 8.4 percent compared to the 12.0 percent median. On the other hand, current asthma (11.4 percent) runs slightly above the 10.8 percent median, suggesting that environmental triggers in a dense urban setting may play a role worth addressing through root-cause investigation.",
      "Access barriers also show up differently in D.C. than in many states. CDC's 2024 BRFSS reports that 3.2 percent of District adults lack health insurance—less than half the 7.5 percent median—and only 8.7 percent could not see a doctor due to cost in the past year, compared with the 11.5 percent median. However, 8.5 percent report fourteen or more days of poor physical health in the past month, and 13.3 percent report fourteen or more days of poor mental health. These figures describe the population at large, not YHN patients; they simply provide context for why someone living in D.C. might benefit from a functional medicine approach that looks beyond symptom suppression.",
      "There is no Your Health Now office inside the District. Every functional medicine visit happens by secure video with Dr. Chris Chianese, MS, DC, CPSC, IFM FMCP. If you later decide you want a physical exam or a chiropractic adjustment, those services are available only at the two clinic locations: 5 W Chestnut Ave in Merchantville, NJ (856-532-2063) and 350 N Main St #201 in Chalfont, PA (609-651-7436). Both operate Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern.",
      "The functional medicine care plan itself does not depend on visiting a clinic. Dr. Chris designs each plan around your specific history, symptoms, and goals, selecting diagnostics only when they are relevant to your case. Some patients never need an in-person visit; others find value in combining telehealth guidance with periodic hands-on care. That choice stays with you.",
    ],
    scheduling:
      "Washington, D.C. is on Eastern time—the same clock as both YHN clinics—so the appointment times you book match your local schedule exactly.",
    faq: [
      {
        q: "I live in Arlington or Silver Spring but work in D.C.—can I use this telehealth service?",
        a: "No. This page covers District of Columbia residents only. Maryland and Virginia are not among the nine jurisdictions where YHN offers functional medicine telehealth. Your home address, not your workplace, determines eligibility.",
      },
      {
        q: "What time zone should I use when booking a video visit from D.C.?",
        a: "Eastern time—no conversion needed. The District of Columbia shares the same clock as both YHN clinics in New Jersey and Pennsylvania, so the times you see on the booking calendar match your wall clock directly.",
      },
      {
        q: "Is there any way to get a physical exam or chiropractic adjustment without traveling?",
        a: "Not through YHN. Physical exams and adjustments happen only at the Merchantville, NJ or Chalfont, PA clinics. The functional medicine plan itself does not require an in-person visit, but if you want hands-on services, you will need to travel to one of the two locations.",
      },
      {
        q: "What happens during the free 30-minute consultation?",
        a: "It is a fit check, not a diagnosis. You and Dr. Chris review your health background, current symptoms, and goals to determine whether personalized functional medicine makes sense for your situation. You also have the opportunity to ask about insurance coverage before deciding on next steps.",
      },
      {
        q: "D.C. has lower obesity and diabetes rates than most states—does that mean functional medicine is less useful here?",
        a: "Population-level data from CDC's 2024 BRFSS shows D.C. adults report lower obesity (25.5% vs. 34.2% median) and diabetes (8.4% vs. 12.0% median), but the district also sees elevated rates of asthma and meaningful percentages of residents experiencing frequent poor physical or mental health days. Functional medicine addresses root causes across a wide range of concerns, not only metabolic disease.",
      },
      {
        q: "Why is Washington, D.C. listed separately from Washington State?",
        a: "They are entirely different jurisdictions—on opposite sides of the country and three time zones apart. D.C. is a federal district on Eastern time; Washington State is in the Pacific time zone. Each has its own telehealth availability page and separate health data.",
      },
    ],
      sections: {
      available: "District of Columbia residents can access functional medicine telehealth visits with Dr. Chris from anywhere within the district boundaries. Because D.C. shares Eastern time with both YHN clinics, scheduling requires no time-zone conversion. The service covers all eight wards—no neighborhood or zip code inside the District is excluded from telehealth eligibility.",
      licensing: "Medical and chiropractic licensing requirements differ across jurisdictions, and Dr. Chris's team verifies coverage for each patient's location before the first appointment. Your Health Now does not assert licensure in any specific state or district on this page. If you have questions about whether telehealth is appropriate for your situation, the free 30-minute consult is the right place to raise them.",
      carePlan: "Every functional medicine plan at YHN starts with a detailed review of your health background, present symptoms, and personal goals. From there, Dr. Chris determines which labs or diagnostic tools are relevant to your case—nothing is ordered by default. The resulting plan is specific to you, not a template applied uniformly across patients.",
      inPerson: "Physical exams and chiropractic adjustments cannot be performed via video. They require one of two YHN locations: Merchantville, NJ (5 W Chestnut Ave) or Chalfont, PA (350 N Main St #201). Both clinics operate Monday through Friday, 7:30 a.m. to 8:00 p.m. Eastern. For D.C. patients who want in-person services, the trip is optional and separate from the telehealth care plan.",
      insurance: "Whether your insurance covers functional medicine visits depends on your individual plan's benefits. The free 30-minute consultation is the best opportunity to ask about coverage specifics before committing to ongoing care. YHN does not guarantee or predict reimbursement outcomes for any patient.",
    },
  },
];

export const TELEHEALTH_STATE_BY_SLUG: Record<string, TelehealthState> =
  Object.fromEntries(TELEHEALTH_STATES.map((s) => [s.slug, s]));

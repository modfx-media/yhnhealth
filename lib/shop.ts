const FULLSCRIPT = "https://us.fullscript.com/s/yourhealthnow/shop/collections";
const SHOPIFY = "https://yhnhealth.myshopify.com/collections";

function fullscript(id: string): string {
  return `${FULLSCRIPT}/${id}`;
}

function shopify(handle: string): string {
  return `${SHOPIFY}/${handle}`;
}

/** Fullscript bottle shots, saved by Fullscript product code. */
function bottles(...codes: string[]): string[] {
  return codes.map((code) => `/images/shop/products/fs-${code.toLowerCase()}.png`);
}

/** Product photos taken from the linked store listings. */
function photos(...files: string[]): string[] {
  return files.map((file) => `/images/shop/products/${file}`);
}

export type ShopButton = { label: string; href: string };

export type ShopProduct = {
  name: string;
  summary?: string;
  includes?: string[];
  button?: ShopButton;
  /** Product photos under /public; packs list one per item. Cards fall back to an icon tile without any. */
  images?: string[];
};

export type ShopGroup = {
  title?: string;
  intro?: string;
  products: ShopProduct[];
  button?: ShopButton;
};

export type ShopCollection = {
  slug: string;
  navLabel: string;
  title: string;
  card: string;
  description: string;
  image: string;
  imageAlt: string;
  /** CSS object-position that keeps the photo's subject in frame when cropped. */
  imageFocus: string;
  groups: ShopGroup[];
};

export const SHOP_PATH = "/shop";

/** Kept out of search results until the client approves the Shop. */
export const SHOP_ROBOTS = { index: false, follow: false };

export const SHOP_INTRO = {
  title: "Better products. Less guesswork.",
  tagline: "Helping You Live the Life You Deserve.",
  paragraphs: [
    "With thousands of supplements, recovery products, and wellness tools available, knowing what is actually worth buying can be difficult. The doctors at Your Health Now have done the searching and sorting for you.",
    "Our Shop features a carefully curated selection of professional-grade supplements and trusted health, recovery, posture, and movement products chosen for their quality, usefulness, and value.",
    "Instead of navigating endless options on your own, shop YHN’s physician-curated collections with confidence, whether you want to support everyday wellness, sleep, digestion, healthy aging, energy, recovery, posture, movement, or performance.",
  ],
  offer: "Enjoy 10% off all purchases through the YHN Shop.",
  image: "/images/shop/shop-hd.jpg",
  imageAlt: "Couple walking along a coastal trail",
  description:
    "Shop physician-curated supplements, recovery tools, posture support, and Lifestyle by Lillee. Enjoy 10% off purchases through the YHN Shop.",
};

export const SHOP_COLLECTIONS: ShopCollection[] = [
  {
    slug: "physician-grade-supplements",
    navLabel: "Physician-Grade Supplements",
    title: "Physician-Grade Supplements",
    card: "Professional-quality supplements, curated by the doctors of YHN and grouped into packs that work well together.",
    description:
      "Professional-quality supplements, thoughtfully curated by the doctors of YHN. Shop by wellness goal or choose a convenient YHN-curated pack.",
    image: "/images/shop/physician-grade-supplements-hd.jpg",
    imageAlt: "Supplement bottles on a stone counter in a clinic",
    imageFocus: "72% 60%",
    groups: [
      {
        intro:
          "Professional-quality supplements, thoughtfully curated by the doctors of YHN. Shop by wellness goal or choose a convenient YHN-curated pack containing foundational products selected to work well together.",
        products: [
          {
            name: "YHN Daily Foundations",
            images: bottles("PU0863", "PU0973", "PU0176"),
            summary: "Daily Essentials Pack",
            includes: [
              "Pure Encapsulations O.N.E. Multivitamin",
              "Pure Encapsulations O.N.E. Omega",
              "Pure Encapsulations Magnesium Glycinate",
            ],
            button: { label: "Shop Daily Essentials Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1MjU=") },
          },
          {
            name: "YHN Sleep & Stress Support",
            images: bottles("PU0176", "PU0456"),
            summary: "Calm + Sleep Pack",
            includes: ["Pure Encapsulations Magnesium Glycinate", "Pure Encapsulations L-Theanine"],
            button: { label: "Shop Calm + Sleep Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1Mjc=") },
          },
          {
            name: "YHN Gut Health & Digestion",
            images: bottles("TH0354", "SF0001"),
            summary: "Daily Gut Health Pack",
            includes: ["Thorne FloraMend Prime Probiotic", "Tomorrow’s Nutrition SunFiber"],
            button: { label: "Shop Daily Gut Health Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1MzA=") },
          },
          {
            name: "YHN Healthy Aging & Longevity",
            images: bottles("PU0973", "TH0411", "TH0349"),
            summary: "Healthy Aging Essentials Pack",
            includes: ["Pure Encapsulations O.N.E. Omega", "Thorne Creatine", "Thorne CoQ10"],
            button: { label: "Shop Healthy Aging Essentials Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1MzE=") },
          },
          {
            name: "YHN Energy & Vitality",
            images: bottles("PU0042", "TH0349", "TH0411"),
            summary: "Daily Energy Pack",
            includes: ["Pure Encapsulations B-Complex Plus", "Thorne CoQ10", "Thorne Creatine"],
            button: { label: "Shop Daily Energy Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1MzI=") },
          },
          {
            name: "YHN Strength, Recovery & Performance",
            images: bottles("BC0170", "TH0411", "DF0400"),
            summary: "Strength & Recovery Pack",
            includes: [
              "Biotics Research Whey Protein Isolate",
              "Thorne Creatine",
              "Designs for Health Electrolyte Synergy",
            ],
            button: { label: "Shop Strength & Recovery", href: fullscript("Q29sbGVjdGlvbi0zNTM1MzU=") },
          },
          {
            name: "YHN Hair, Skin & Nail Health",
            images: bottles("DF0452", "PU1031"),
            summary: "Beauty From Within Pack",
            includes: ["Designs for Health Whole Body Collagen", "Pure Encapsulations Hair/Skin/Nails Ultra"],
            button: { label: "Shop Beauty From Within Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1Mzc=") },
          },
          {
            name: "YHN Heart & Cardiometabolic Wellness",
            images: bottles("PU0973", "TH0349", "PU0176"),
            summary: "Heart Health Essentials Pack",
            includes: [
              "Pure Encapsulations O.N.E. Omega",
              "Thorne CoQ10",
              "Pure Encapsulations Magnesium Glycinate",
            ],
            button: { label: "Shop Heart Health Essentials Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1NDA=") },
          },
          {
            name: "YHN Immune Resilience",
            images: bottles("PU0555", "PU0243"),
            summary: "Immune Essentials Pack",
            includes: ["Pure Encapsulations Vitamin D3 1,000 IU", "Pure Encapsulations Zinc 15"],
            button: { label: "Shop Immune Essentials Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1NDI=") },
          },
        ],
      },
    ],
  },
  {
    slug: "pain-recovery",
    navLabel: "Pain & Recovery",
    title: "Pain & Recovery",
    card: "Trusted tools for everyday soreness, tension, and home care between visits.",
    description:
      "Trusted tools to support recovery, relieve everyday soreness and tension, and extend appropriate home care between visits.",
    image: "/images/shop/pain-recovery-hd.jpg",
    imageAlt: "Illustrated body highlighting joints for pain and recovery",
    imageFocus: "76% 40%",
    groups: [
      {
        intro:
          "Trusted tools to support recovery, relieve everyday soreness and tension, and extend appropriate home care between visits.",
        products: [
          {
            name: "Biofreeze Professional 3-oz Roll-On",
            images: photos("biofreeze.jpg"),
            summary: "Targeted cooling relief without the mess. An easy roll-on topical for sore muscles and joints.",
          },
          {
            name: "Core Soft Comfort CorPak Reusable Heat/Cold Packs",
            images: photos("corpak.jpg"),
            summary: "One pack, hot or cold. A versatile reusable therapy pack for everyday aches, soreness, and recovery.",
          },
          {
            name: "Original TheraCane",
            images: photos("theracane.jpg"),
            summary:
              "Put pressure exactly where you need it. A simple self-massage tool designed to reach difficult trigger points without requiring another person.",
          },
          {
            name: "Therasage Infrared Jade Heating Pads",
            images: photos("therasage-jade.jpg"),
            summary:
              "Soothing warmth, right where you need it. A flexible infrared heating pad with natural jade stones for targeted comfort and muscle relaxation.",
          },
          {
            name: "SmartTract Rechargeable Red Light & Heating Pad",
            images: photos("smarttract.jpg"),
            summary:
              "Light and warmth, working together. A rechargeable pad combining red and near-infrared light with gentle heat for targeted comfort and relaxation.",
          },
        ],
        button: { label: "Shop Pain & Recovery", href: shopify("pain-recovery") },
      },
    ],
  },
  {
    slug: "sleep-posture",
    navLabel: "Sleep & Posture",
    title: "Sleep & Posture",
    card: "Physician-selected pillows and cushions for more comfortable head, neck, and seated support.",
    description:
      "Better support for the hours your body spends recovering. Physician-selected pillows designed to support more comfortable positioning of the head and neck.",
    image: "/images/shop/sleep-posture-hd.jpg",
    imageAlt: "Woman sleeping on a contoured cervical pillow",
    imageFocus: "80% 55%",
    groups: [
      {
        intro:
          "Better support for the hours your body spends recovering. Physician-selected pillows designed to support more comfortable positioning of the head and neck.",
        products: [
          {
            name: "Core Tri-Core Cervical Support Pillow",
            images: photos("tri-core-pillow.jpg"),
            summary:
              "A chiropractic favorite for cervical support. Designed to help support the natural contour of the neck during sleep.",
          },
          {
            name: "TEMPUR-Pedic TEMPUR-Neck™ Pillow",
            images: photos("tempur-neck.jpg"),
            summary:
              "Premium pressure-relieving support with a contoured cervical design. A recognizable premium option for sleepers who prefer firmer, structured neck support.",
          },
          {
            name: "BodyMed Contoured Lumbar Cushion",
            images: photos("bodymed-lumbar.jpg"),
            summary:
              "Premium support for better sitting posture. Ergonomically designed to support the mid and lower back during extended sitting at home, at work, or while traveling.",
          },
          {
            name: "Gelco GSeat Ultra Coccyx & Posture Cushion",
            images: photos("gelco-gseat.jpg"),
            summary:
              "Premium seated support for the tailbone and lower back. A gel-and-memory-foam cushion designed to reduce pressure on the coccyx, encourage better seated posture, and improve comfort during prolonged sitting.",
          },
          {
            name: "Apex Cervical Orthotic",
            images: photos("apex-cervical.jpg"),
            summary:
              "Targeted cervical posture support for appropriate home use. A professional spinal orthotic designed to provide controlled cervical extension and support restoration of healthier cervical positioning when recommended by your YHN physician.",
          },
        ],
        button: { label: "Shop Sleep & Posture", href: shopify("sleep-posture") },
      },
    ],
  },
  {
    slug: "movement-support",
    navLabel: "Movement & Support",
    title: "Movement & Support",
    card: "Practical support for staying active at home, at work, and during exercise.",
    description:
      "Support better movement at home, at work, and during exercise. Practical products selected to help you stay active, supported, and consistent.",
    image: "/images/shop/movement-support-hd.jpg",
    imageAlt: "Woman exercising with a resistance band at home",
    imageFocus: "64% 35%",
    groups: [
      {
        intro:
          "Support better movement at home, at work, and during exercise. Practical products selected to help you stay active, supported, and consistent.",
        products: [
          {
            name: "TheraCopper Lumbar Support Wrap",
            images: photos("theracopper-lumbar.jpg"),
            summary: "Structured lumbar support when your lower back needs it. Designed to provide adjustable support during everyday activity.",
          },
          {
            name: "BodySport Adjustable Ankle Weight Pair",
            images: photos("bodysport-ankle-weights.jpg"),
            summary: "Adjustable resistance for your strength routine. Build strength at your own pace. Easily adjust the weight as your workouts progress.",
          },
          {
            name: "Serola Sacroiliac Support Belt",
            images: photos("serola-si-belt.jpg"),
            summary: "Targeted support around the pelvis and SI region. A low-profile option for activities where additional pelvic support is desired.",
          },
          {
            name: "Resistance Band Set",
            images: photos("resistance-bands.jpg"),
            summary: "Simple equipment. Hundreds of exercises. Progressive resistance bands for strengthening, mobility work, rehabilitation, and home exercise.",
          },
        ],
        button: { label: "Shop Movement & Support", href: shopify("movement-support") },
      },
    ],
  },
  {
    slug: "lifestyle-by-lillee",
    navLabel: "Lifestyle by Lillee",
    title: "Lifestyle by Lillee",
    card: "Clean. Strong. Beautiful. Well. Dr. Lillee’s curated beauty, fitness, and home collection.",
    description:
      "Dr. Lillee’s curated collection of clean skincare, professional-grade supplements, fitness essentials, hair care, beauty, and healthier-home products.",
    image: "/images/shop/lifestyle-by-lillee-hd.jpg",
    imageAlt: "Dr. Lillee Chianese",
    imageFocus: "80% 30%",
    groups: [
      {
        intro:
          "Women are surrounded by endless choices in beauty, wellness, fitness, and healthy living. Lifestyle by Lillee makes those choices easier. Dr. Lillee has brought together a carefully curated collection of products selected for quality, clean ingredients where applicable, usefulness, performance, and everyday value, from professional-grade supplements and fitness essentials to clean skincare, beauty, hair care, and healthier-home products. Rather than searching through thousands of products and wondering what is worth buying, start with a collection already narrowed down for you.",
        products: [],
      },
      {
        title: "Clean Skin & Glow",
        intro: "Clean skincare designed to simplify your routine while supporting hydrated, smooth, radiant-looking skin from head to toe.",
        products: [
          {
            name: "Organic 3-Step Anti-Aging Skin Care Routine",
            images: photos("skin-3-step.jpg"),
            summary: "A simple daily system combining cleanser, toner, and moisturizer for women who want an easy, clean foundational skincare routine.",
          },
          {
            name: "Organic Vitamin C Serum 20%",
            images: photos("vitamin-c-serum.jpg"),
            summary: "A concentrated brightening serum selected to support smoother, more radiant-looking skin and an even complexion.",
          },
          {
            name: "Triple Action Daily Moisturizer, Organic SPF 30",
            images: photos("triple-action-spf.jpg"),
            summary: "A daily moisturizer combining hydration with mineral SPF 30 protection for an easy morning skincare step.",
          },
          {
            name: "Organic Firming Body Lotion",
            images: photos("firming-lotion.jpg"),
            summary: "Clean body care selected to hydrate and support smoother, firmer-looking skin.",
          },
          {
            name: "Organic Silky Dry Body Oil",
            images: photos("dry-body-oil.jpg"),
            summary: "A lightweight, fast-absorbing body oil for clean hydration and a healthy-looking glow without a heavy or greasy feel.",
          },
        ],
        button: { label: "Shop Clean Skin & Glow", href: shopify("lillees-clean-skin-glow") },
      },
      {
        title: "Beauty From Within",
        intro: "Support healthy-looking hair, skin, and nails from the inside with professional-grade nutritional foundations.",
        products: [
          {
            name: "Beauty From Within Pack",
            images: bottles("DF0452", "PU1031"),
            includes: ["Designs for Health Whole Body Collagen", "Pure Encapsulations Hair/Skin/Nails Ultra"],
            button: { label: "Shop Beauty From Within", href: fullscript("Q29sbGVjdGlvbi0zNjAwOTQ=") },
          },
        ],
      },
      {
        title: "Hormone & Cycle Support",
        intro:
          "Professional-grade nutritional support selected for the changing wellness needs of women throughout the month and across different stages of life.",
        products: [
          {
            name: "Monthly Cycle & PMS Support",
            images: bottles("PU0087"),
            summary:
              "Pure Encapsulations PMS Essentials. Selected to support menstrual comfort, mood, cravings, bloating, and other common monthly wellness concerns.",
            button: { label: "Shop Monthly Cycle & PMS Support", href: fullscript("Q29sbGVjdGlvbi0zNjAwODM=") },
          },
          {
            name: "Female Hormone Balance Support",
            images: bottles("DF0045"),
            summary:
              "Designs for Health FemGuard + Balance. A comprehensive professional-grade formula for women seeking broader nutritional support for healthy female hormone balance.",
            button: { label: "Shop Female Hormone Balance Support", href: fullscript("Q29sbGVjdGlvbi0zNjAwODc=") },
          },
          {
            name: "Perimenopause & Midlife Support",
            images: bottles("DF0554"),
            summary:
              "Designs for Health FemGuard-HF. Targeted nutritional support for women navigating common midlife and menopausal wellness concerns.",
            button: { label: "Shop Perimenopause & Midlife Support", href: fullscript("Q29sbGVjdGlvbi0zNjAwODk=") },
          },
        ],
      },
      {
        title: "Strong & Sculpted",
        intro:
          "Build strength, support lean muscle, stay active, and recover well with Lillee Approved nutrition and simple home fitness essentials.",
        products: [
          {
            name: "Strength & Recovery Pack",
            images: bottles("BC0170", "TH0411", "DF0400"),
            summary: "Professional-grade nutrition.",
            includes: [
              "Biotics Research Whey Protein Isolate (Vanilla, Chocolate & Plain)",
              "Thorne Creatine",
              "Designs for Health Electrolyte Synergy",
            ],
            button: { label: "Shop Strength & Recovery Pack", href: fullscript("Q29sbGVjdGlvbi0zNTM1MzU=") },
          },
          {
            name: "XGear Hip & Glute Training Band Trio",
            images: photos("xgear-bands.png"),
            summary: "Simple progressive resistance for strength, toning, mobility, and home workouts.",
          },
          {
            name: "PersonalHour Floor Practice Trio",
            images: photos("floor-trio.jpg"),
            summary: "Three essentials, one simple setup. A rubber mat, pilates ring, and exercise ball for workouts, pilates, and everyday movement at home.",
          },
          {
            name: "PersonalHour Home Pilates Kit",
            images: photos("pilates-kit.jpg"),
            summary: "Your Pilates routine, all together. A coordinated kit with a mat, pilates ring, and weights for convenient strength and floor workouts at home.",
          },
          {
            name: "BodySport Pilates Ring",
            images: photos("pilates-ring.jpg"),
            summary: "Compact resistance training for Pilates-style core, upper-body, and lower-body exercise.",
          },
          {
            name: "24 Hour Sport Exercise Mat",
            images: photos("exercise-mat.jpg"),
            summary: "A versatile foundation for stretching, mobility work, yoga, Pilates, and floor exercise.",
          },
        ],
        button: { label: "Shop Strong & Sculpted", href: shopify("strong-sculpted") },
      },
      {
        title: "Healthy Hair & Scalp",
        intro: "Clean, targeted hair and scalp care selected to support stronger-looking, healthier, fuller-feeling hair.",
        products: [
          {
            name: "Organic Caffeine Hair Growth System: 3-Step Treatment Set",
            images: photos("hair-trio.jpg"),
            summary:
              "A complete clean hair and scalp routine for women looking for a simple, coordinated system rather than buying unrelated products separately.",
          },
          {
            name: "Organic Caffeine Hair Growth Serum: Scalp Treatment",
            images: photos("hair-serum.jpg"),
            summary: "A targeted leave-on scalp serum for women who want a focused addition to their regular hair routine.",
          },
          {
            name: "Organic Caffeine Shampoo",
            images: photos("hair-shampoo.jpg"),
            summary: "A clean shampoo option designed to complement the hair and scalp system and serve as an easy replenishment purchase.",
          },
          {
            name: "Organic Caffeine Hair Growth Mask",
            images: photos("hair-mask.jpg"),
            summary: "A deep-conditioning treatment selected for women looking to support healthier-looking, stronger, well-conditioned hair.",
          },
        ],
        button: { label: "Shop Healthy Hair & Scalp", href: shopify("healthy-hair-scalp") },
      },
      {
        title: "Clean Beauty Essentials",
        intro:
          "A small collection of clean everyday makeup essentials chosen to enhance natural beauty. Cruelty-free, paraben-free, vegan, and formulated with natural ingredients.",
        products: [
          { name: "RoryLee® Xtra Lash Clean Mascara", images: photos("rorylee-mascara.jpg"), summary: "A clean everyday mascara selected as a simple, high-use beauty essential." },
          { name: "RoryLee® Mineral Blush", images: photos("rorylee-blush.jpg"), summary: "A lightweight mineral option for adding natural-looking color without a complicated makeup routine." },
          { name: "RoryLee® Lip Liner", images: photos("rorylee-lip-liner.jpg"), summary: "A simple beauty staple for definition and longer-lasting lip color." },
          { name: "RoryLee® Brow Gels", images: photos("rorylee-brow-gel.jpg"), summary: "Easy-to-use brow definition and hold with a natural-looking finish." },
          { name: "RoryLee® Sheer Mint Glosses", images: photos("rorylee-gloss.jpg"), summary: "An easy everyday lip product for color, shine, and a polished look without a heavy lipstick feel." },
          { name: "RoryLee® Eye Liner", images: photos("rorylee-eye-liner.jpg"), summary: "An everyday eyeliner for defining your eyes and enhancing your natural look with a simple finishing touch." },
        ],
        button: { label: "Shop Clean Beauty Essentials", href: shopify("clean-beauty-essentials") },
      },
      {
        title: "Lillee's Clean Home",
        intro:
          "A cleaner lifestyle should extend beyond what goes on or in your body. Reduce unnecessary harsh household chemicals while keeping the home genuinely clean.",
        products: [
          {
            name: "Green Llama Complete Surface Cleaner Starter Kit",
            images: photos("greenllama-starter.jpg"),
            summary: "A refillable three-cleaner system designed for everyday household surfaces without accumulating disposable plastic bottles.",
          },
          {
            name: "Green Llama Max Strength Fragrance-Free Laundry Powder",
            images: photos("greenllama-laundry.jpg"),
            summary: "A concentrated fragrance-free laundry option selected for households wanting effective cleaning with a simpler ingredient profile.",
          },
          {
            name: "Green Llama Dishwasher Tablets",
            images: photos("greenllama-dishwasher.jpg"),
            summary: "Convenient dishwasher cleaning with a strong clean-product positioning and repeat-purchase potential.",
          },
          {
            name: "Green Llama Expert Home Cleaner Kit",
            images: photos("greenllama-expert.jpg"),
            summary:
              "A premium whole-home bundle covering kitchen, bathroom, glass, laundry, dishes, and general cleaning for customers who want to make the clean-home switch all at once.",
          },
        ],
        button: { label: "Shop Lillee's Clean Home", href: shopify("lillees-clean-home") },
      },
    ],
  },
  {
    slug: "custom-solutions",
    navLabel: "Custom Solutions",
    title: "Custom Solutions",
    card: "Individually customized orthotics, cast at the Merchantville or Chalfont clinic.",
    description:
      "Some products should fit you, not the other way around. Schedule a custom Foot Levelers orthotics casting at Merchantville or Chalfont.",
    image: "/images/shop/custom-solutions-hd.jpg",
    imageAlt: "Custom foot orthotics beside a sneaker",
    imageFocus: "70% 60%",
    groups: [
      {
        intro:
          "Some products should fit you, not the other way around. YHN offers individually customized solutions selected to support your comfort, movement, and unique biomechanics.",
        products: [
          {
            name: "Custom Foot Levelers Orthotics",
            images: ["/images/shop/custom-solutions-hd.jpg"],
            summary:
              "Support designed around your feet. YHN offers Foot Levelers custom orthotics, individually crafted to support your feet’s unique structure and help you move comfortably through everyday life.",
          },
        ],
      },
    ],
  },
  {
    slug: "partner-recommendations",
    navLabel: "Partner Recommendations",
    title: "Partner Recommendations",
    card: "A short list of partner products the doctors recommend, each with a patient discount.",
    description:
      "A select collection of partner products and technologies chosen for quality, usefulness, and value, including Saatva and MitoPRO.",
    image: "/images/shop/partner-recommendations-hd.jpg",
    imageAlt: "Two people reviewing recovery products at a table",
    imageFocus: "68% 40%",
    groups: [
      {
        intro:
          "A select collection of products and technologies we believe may provide meaningful value for our patients and community. Rather than offering endless options, we've narrowed this page to products from established companies that meet our standards for quality, usefulness, and value.",
        products: [
          {
            name: "Saatva Classic Mattress",
            images: photos("saatva-classic.jpg"),
            summary:
              "Premium sleep and spinal support from America's best-selling online luxury innerspring mattress. Enjoy our 15% off discount, plus free white-glove delivery and setup and a 365-night trial.",
            button: { label: "Shop Saatva & Save 15%", href: "https://partners.saatva.com/ipd7q5fm3fyx" },
          },
          {
            name: "MitoPRO",
            images: photos("mitopro.png"),
            summary: "A premium full-body red and near-infrared light system for wellness, recovery, and healthy-lifestyle support.",
            button: { label: "Shop MitoPRO & Save 5%", href: "https://www.mitoredlight.com/LILLEE89766" },
          },
        ],
      },
    ],
  },
];

export const CASTING_LINKS: ShopButton[] = [
  {
    label: "Schedule Casting at Merchantville",
    href: "https://yourhealthnow.janeapp.com/locations/mmwc/book#/staff_member/1/treatment/27",
  },
  {
    label: "Schedule Casting at Chalfont",
    href: "https://yourhealthnow.janeapp.com/locations/afc/book#/staff_member/3/treatment/27",
  },
];

export function shopCollection(slug: string): ShopCollection | undefined {
  return SHOP_COLLECTIONS.find((collection) => collection.slug === slug);
}

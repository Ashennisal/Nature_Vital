export interface ProductType {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  benefits: string[];
  usageGuide: string;
  price: number;
  originalPrice?: number;
  stock: number;
  inStock: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  rating: number;
  reviewCount: number;
  image: string;
  categorySlug: string;
  categoryName: string;
}

export interface CategoryType {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  iconName?: string;
}

export const INITIAL_CATEGORIES: CategoryType[] = [
  {
    id: "cat-1",
    name: "Women's Health & Fertility",
    slug: "womens-health",
    description: "Natural remedies for hormonal balance, fibroids, cysts, and fertility support.",
    image: "/images/categories/womens-health.png",
  },
  {
    id: "cat-2",
    name: "Men's Health & Vitality",
    slug: "mens-health",
    description: "Holistic herbal blends for prostate health, stamina, and male vitality.",
    image: "/images/categories/mens-health.png",
  },
  {
    id: "cat-3",
    name: "Cardiovascular & Blood Pressure",
    slug: "cardiovascular",
    description: "Supplements for healthy blood flow, heart rhythm, and arterial elasticity.",
    image: "/images/categories/cardiovascular.jpg",
  },
  {
    id: "cat-4",
    name: "Diabetes & Blood Sugar Support",
    slug: "blood-sugar",
    description: "Herbal extracts to support healthy glucose levels and pancreatic function.",
    image: "/images/categories/blood-sugar.png",
  },
  {
    id: "cat-5",
    name: "Nerve & Brain Wellness",
    slug: "nerve-brain",
    description: "Nutrients to relieve neuropathic pain, calm anxiety, and boost cognitive clarity.",
    image: "/images/categories/nerve-brain.png",
  },
  {
    id: "cat-6",
    name: "Joint, Bone & Pain Relief",
    slug: "joints-pain",
    description: "Herbal anti-inflammatory formulations for arthritis, back pain, and cartilage repair.",
    image: "/images/categories/joints-pain.jpg",
  },
  {
    id: "cat-7",
    name: "Detox, Gut & Kidney Care",
    slug: "detox-gut-kidney",
    description: "Total body cleansing, digestive harmony, and kidney & liver protection.",
    image: "/images/categories/detox-gut-kidney.png",
  },
  {
    id: "cat-8",
    name: "Respiratory & Oral Health",
    slug: "respiratory-oral",
    description: "Clearing airway passages, lung nourishment, and refreshing oral sprays.",
    image: "/images/categories/respiratory-oral.png",
  }
];

export const INITIAL_PRODUCTS: ProductType[] = [
  {
    id: "prod-1",
    name: "ClearBalance (Zero Fibroids & Hormonal Balance)",
    slug: "clearbalance-zero-fibroids",
    subtitle: "Naturally dissolves fibroids, ovarian cysts & balances estrogen",
    description: "ClearBalance is our premier natural formulation designed to address uterine fibroids, ovarian cysts, blocked fallopian tubes, and painful menstrual cycles without invasive surgery. Formulated with synergistic bio-active herbs that restore endocrine balance and reduce pelvic inflammation.",
    benefits: [
      "Assists in shrinking uterine fibroids and cysts naturally",
      "Balances estrogen and progesterone levels",
      "Relieves heavy bleeding and pelvic cramps",
      "Promotes uterine cleanliness and reproductive vitality"
    ],
    usageGuide: "Take 2 capsules twice daily with warm water after meals, or as advised by your Nature Vital consultant.",
    price: 4500,
    originalPrice: 5200,
    stock: 45,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 38,
    image: "/images/products/clearbalance-zero-fibroids.jpg",
    categorySlug: "womens-health",
    categoryName: "Women's Health & Fertility"
  },
  {
    id: "prod-2",
    name: "BP Harmony (Healthy Blood Flow)",
    slug: "bp-harmony-healthy-blood-flow",
    subtitle: "Supports normal blood pressure and arterial flexibility",
    description: "BP Harmony combines potent botanical extracts clinically recognized for regulating blood vessel tension, lowering arterial stiffness, and preventing hypertensive spikes. Helps soothe the nervous system and protect cardiac vitality.",
    benefits: [
      "Maintains optimal blood pressure levels",
      "Relaxes constricted blood vessels and improves circulation",
      "Reduces dizziness, palpitations, and morning headaches",
      "Promotes calm cardiovascular endurance"
    ],
    usageGuide: "Take 2 capsules in the morning and 2 in the evening with meals.",
    price: 3500,
    originalPrice: 4000,
    stock: 60,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 29,
    image: "/images/products/bp-harmony-healthy-blood-flow.png",
    categorySlug: "cardiovascular",
    categoryName: "Cardiovascular & Blood Pressure"
  },
  {
    id: "prod-3",
    name: "Super Glucoherb (Diabetes Free)",
    slug: "super-glucoherb-diabetes-free",
    subtitle: "Natural blood sugar regulator and insulin sensitizer",
    description: "Super Glucoherb contains active phytocompounds designed to stimulate insulin production from pancreatic beta cells, decrease glucose absorption in the gut, and alleviate diabetic symptoms such as frequent urination, chronic fatigue, and blurred vision.",
    benefits: [
      "Helps stabilize fasting and post-meal blood sugar levels",
      "Improves cellular insulin sensitivity",
      "Protects against diabetic neuropathy and organ strain",
      "Boosts daily vitality and metabolic energy"
    ],
    usageGuide: "Take 2 capsules twice daily, 30 minutes before main meals.",
    price: 4200,
    originalPrice: 4800,
    stock: 40,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 42,
    image: "/images/products/super-glucoherb-diabetes-free.png",
    categorySlug: "blood-sugar",
    categoryName: "Diabetes & Blood Sugar Support"
  },
  {
    id: "prod-4",
    name: "Nerve Flex (Calm Nerves & Neuropathy)",
    slug: "nerve-flex-calm-nerves",
    subtitle: "Relieves numbness, tingling, burning nerve pain & sciatica",
    description: "Nerve Flex is specifically compounded for peripheral neuropathy, sciatic nerve pain, tingling fingers/toes, and spinal nerve compression. It provides essential neuro-protective herbal extracts that soothe inflamed nerve sheaths and promote nerve regeneration.",
    benefits: [
      "Alleviates numbness, burning sensations, and pins-and-needles",
      "Soothes sciatic and lumbar nerve inflammation",
      "Enhances peripheral blood micro-circulation to nerve endings",
      "Improves mobility and restful sleep"
    ],
    usageGuide: "Take 2 capsules twice daily with warm water.",
    price: 3800,
    originalPrice: 4300,
    stock: 35,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 31,
    image: "/images/products/nerve-flex-calm-nerves.png",
    categorySlug: "nerve-brain",
    categoryName: "Nerve & Brain Wellness"
  },
  {
    id: "prod-5",
    name: "Mengevity (Man Power & Vitality)",
    slug: "mengevity-man-power",
    subtitle: "High-potency endurance, testosterone booster & prostate support",
    description: "Mengevity is an exceptional herbal tonic designed specifically for men experiencing low stamina, erectile dysfunction, fatigue, and early prostate enlargement. It restores vitality, improves pelvic circulation, and supports hormonal balance naturally.",
    benefits: [
      "Boosts physical endurance, energy, and male libido",
      "Improves blood flow to the pelvic region",
      "Supports healthy testosterone and vitality levels",
      "Reduces chronic fatigue and stress"
    ],
    usageGuide: "Take 2 capsules daily, preferably with evening meals.",
    price: 4500,
    originalPrice: 5000,
    stock: 50,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    rating: 5.0,
    reviewCount: 54,
    image: "/images/products/mengevity-man-power.png",
    categorySlug: "mens-health",
    categoryName: "Men's Health & Vitality"
  },
  {
    id: "prod-6",
    name: "ProstaEase (Prostate Health Formula)",
    slug: "prostaease",
    subtitle: "Targeted support for enlarged prostate (BPH) and urinary flow",
    description: "ProstaEase contains specialized herbal extracts like Saw Palmetto, Pygeum, and Zinc herbal complexes that reduce inflammation of the prostate gland, ease night-time urination, and restore a strong, uninterrupted urinary stream.",
    benefits: [
      "Reduces nighttime trips to the bathroom",
      "Relieves weak stream, dribbling, and bladder discomfort",
      "Supports healthy prostate size and cellular health",
      "Promotes complete bladder emptying"
    ],
    usageGuide: "Take 2 capsules twice daily with meals.",
    price: 4500,
    originalPrice: 5200,
    stock: 30,
    inStock: true,
    isFeatured: true,
    isBestSeller: false,
    rating: 4.8,
    reviewCount: 22,
    image: "/images/products/prostaease.png",
    categorySlug: "mens-health",
    categoryName: "Men's Health & Vitality"
  },
  {
    id: "prod-7",
    name: "Femmetone (Menstrual Comfort & Harmony)",
    slug: "femmetone-menstrual-comfort",
    subtitle: "Regulates irregular periods, PMS and hormonal imbalance",
    description: "Femmetone provides nourishing herbal support for women of all ages. It eases severe premenstrual tension, stabilizes irregular menstrual cycles, alleviates hormonal mood swings, and combats acne breakouts caused by hormonal imbalances.",
    benefits: [
      "Restores regular 28-day menstrual rhythm",
      "Eases pre-menstrual bloating, cramps, and breast tenderness",
      "Helps clear hormonal skin flare-ups",
      "Supports natural fertility and ovulation"
    ],
    usageGuide: "Take 1-2 capsules twice daily starting a week before your period or continuously as prescribed.",
    price: 3500,
    originalPrice: 3900,
    stock: 45,
    inStock: true,
    isFeatured: false,
    isBestSeller: true,
    rating: 4.7,
    reviewCount: 19,
    image: "/images/products/femmetone-menstrual-comfort.png",
    categorySlug: "womens-health",
    categoryName: "Women's Health & Fertility"
  },
  {
    id: "prod-8",
    name: "Vital KidneyCare (Renal & Urinary Wellness)",
    slug: "vital-kidneycare",
    subtitle: "Cleanses kidneys, flushes toxins & prevents kidney stones",
    description: "Vital KidneyCare is a synergistic blend of diuretic and kidney-tonifying herbs that stimulate healthy filtration, reduce protein leakage in urine, break down urinary sediment/stones, and strengthen overall renal performance.",
    benefits: [
      "Enhances kidney filtration rate and waste clearance",
      "Assists in dissolving and expelling urinary stones",
      "Reduces lower back soreness and urinary tract irritation",
      "Maintains optimal electrolyte balance"
    ],
    usageGuide: "Take 2 capsules twice daily with plenty of drinking water throughout the day.",
    price: 4200,
    originalPrice: 4700,
    stock: 28,
    inStock: true,
    isFeatured: true,
    isBestSeller: false,
    rating: 4.8,
    reviewCount: 17,
    image: "/images/products/vital-kidneycare.png",
    categorySlug: "detox-gut-kidney",
    categoryName: "Detox, Gut & Kidney Care"
  },
  {
    id: "prod-9",
    name: "Nature Super Detox (Full Body Cleanse)",
    slug: "nature-super-detox-amazing-body-fitness",
    subtitle: "Complete cellular, liver and colon detoxifier",
    description: "Nature Super Detox revitalizes the digestive tract, cleanses the liver, and eliminates years of accumulated metabolic waste. Helps flatten bloating, enhances skin glow, and jump-starts healthy weight management.",
    benefits: [
      "Thoroughly cleanses the colon and digestive system",
      "Stimulates liver detox enzymes and bile flow",
      "Relieves persistent constipation and belly bloating",
      "Boosts metabolism and immune resilience"
    ],
    usageGuide: "Take 2 capsules at night before bedtime with a glass of warm water.",
    price: 3500,
    originalPrice: 4000,
    stock: 55,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 46,
    image: "/images/products/nature-super-detox-amazing-body-fitness.png",
    categorySlug: "detox-gut-kidney",
    categoryName: "Detox, Gut & Kidney Care"
  },
  {
    id: "prod-10",
    name: "Joint Guard (Arthritis & Cartilage Shield)",
    slug: "joint-guard",
    subtitle: "Restores joint flexibility, lubricates cartilage & relieves stiffness",
    description: "Joint Guard delivers natural herbal anti-inflammatories combined with natural chondro-protective compounds. Ideal for osteoarthritis, rheumatoid arthritis, knee stiffness, and age-related wear and tear.",
    benefits: [
      "Reduces joint inflammation, swelling, and morning stiffness",
      "Stimulates synovial fluid lubrication in knees and hips",
      "Slows down cartilage degeneration",
      "Improves daily mobility and walking comfort"
    ],
    usageGuide: "Take 2 capsules twice daily after meals.",
    price: 3700,
    originalPrice: 4200,
    stock: 35,
    inStock: true,
    isFeatured: false,
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 26,
    image: "/images/products/joint-guard.jpg",
    categorySlug: "joints-pain",
    categoryName: "Joint, Bone & Pain Relief"
  },
  {
    id: "prod-11",
    name: "GutHarmony (Digestive & Colon Health)",
    slug: "gutharmony",
    subtitle: "Soothes ulcers, acid reflux, gastritis & IBS",
    description: "GutHarmony coats and protects the stomach lining, neutralizes excess gastric acid naturally, combats H. Pylori bacteria overgrowth, and alleviates painful stomach ulcers and irritable bowel syndrome.",
    benefits: [
      "Soothes burning stomach ulcers and gastritis",
      "Stops acid reflux, heartburn, and sour burping",
      "Promotes healthy gut microbiome and nutrient absorption",
      "Reduces abdominal cramps and gas"
    ],
    usageGuide: "Take 2 capsules twice daily, 20 minutes before breakfast and dinner.",
    price: 3600,
    originalPrice: 4100,
    stock: 40,
    inStock: true,
    isFeatured: true,
    isBestSeller: false,
    rating: 4.9,
    reviewCount: 33,
    image: "/images/products/gutharmony.jpg",
    categorySlug: "detox-gut-kidney",
    categoryName: "Detox, Gut & Kidney Care"
  },
  {
    id: "prod-12",
    name: "SlimVital (Natural Body Fitness)",
    slug: "slimvital",
    subtitle: "Accelerates fat breakdown and controls food cravings",
    description: "SlimVital combines thermo-botanicals that activate stubborn visceral fat burning, curb unhealthy carbohydrate cravings, and tone the waistline without harmful stimulants or dangerous laxatives.",
    benefits: [
      "Burns stubborn abdominal and visceral fat",
      "Suppresses unhealthy appetite and sweet cravings",
      "Converts stored fats into usable clean energy",
      "Helps sustain long-term weight reduction"
    ],
    usageGuide: "Take 2 capsules in the morning before breakfast with warm lemon water.",
    price: 3900,
    originalPrice: 4500,
    stock: 30,
    inStock: true,
    isFeatured: false,
    isBestSeller: true,
    rating: 4.7,
    reviewCount: 27,
    image: "/images/products/slimvital.png",
    categorySlug: "detox-gut-kidney",
    categoryName: "Detox, Gut & Kidney Care"
  },
  {
    id: "prod-13",
    name: "Vital Breathwell (Fresh Breath & Lung Relief)",
    slug: "vital-breathwell-fresh-breath",
    subtitle: "Clears bronchial passages, relieves asthma & chronic cough",
    description: "Formulated for respiratory relief, asthma attacks, bronchitis, and smokers' lungs. It thins thick mucus, expands bronchial tubes, and protects against chest infections and allergic coughing.",
    benefits: [
      "Expands airway passages and eases wheezing",
      "Clears stubborn chest phlegm and cough",
      "Nourishes lung tissue and protects bronchial lining",
      "Alleviates sinus and seasonal chest congestion"
    ],
    usageGuide: "Take 2 capsules twice daily, or 1 tablespoon if liquid extract.",
    price: 3000,
    originalPrice: 3500,
    stock: 25,
    inStock: true,
    isFeatured: false,
    isBestSeller: false,
    rating: 4.8,
    reviewCount: 15,
    image: "/images/products/vital-breathwell-fresh-breath.png",
    categorySlug: "respiratory-oral",
    categoryName: "Respiratory & Oral Health"
  },
  {
    id: "prod-14",
    name: "PainClear (Instant Natural Pain Relief)",
    slug: "painclear",
    subtitle: "Fast-acting herbal remedy for muscle, spine & nerve pain",
    description: "PainClear is a fast-acting organic formula that interrupts pain pathways naturally. Excellent for chronic backache, tension headaches, muscle stiffness, and post-workout soreness without gastric side effects.",
    benefits: [
      "Rapid relief from backache, neck pain, and headaches",
      "Relaxes tense, spasmodic muscle fibers",
      "Non-habit forming and gentle on the stomach",
      "Accelerates recovery from physical strain"
    ],
    usageGuide: "Take 2 capsules as needed with water, up to three times daily.",
    price: 2800,
    originalPrice: 3200,
    stock: 45,
    inStock: true,
    isFeatured: false,
    isBestSeller: false,
    rating: 4.7,
    reviewCount: 18,
    image: "/images/products/painclear.png",
    categorySlug: "joints-pain",
    categoryName: "Joint, Bone & Pain Relief"
  },
  {
    id: "prod-15",
    name: "NatureFem (Infections Free)",
    slug: "naturefem-infections-free",
    subtitle: "Eliminates recurrent yeast infections, BV, UTI & odor",
    description: "NatureFem is a specialized antibacterial and antifungal botanical solution for women struggling with persistent Candidiasis, bacterial vaginosis, itching, abnormal discharge, and recurring urinary tract infections.",
    benefits: [
      "Eradicates recurrent vaginal yeast and BV infections",
      "Stops intimate itching, burning, and unusual odor",
      "Restores natural vaginal pH and protective flora",
      "Prevents painful UTIs and bladder irritation"
    ],
    usageGuide: "Take 2 capsules twice daily for 15-30 days for complete resolution.",
    price: 3800,
    originalPrice: 4400,
    stock: 35,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 39,
    image: "/images/products/naturefem-infections-free.png",
    categorySlug: "womens-health",
    categoryName: "Women's Health & Fertility"
  },
  {
    id: "prod-16",
    name: "Vital Bicarbonate of Soda Powder (Kitchen Remedy)",
    slug: "vital-bicarbonate-of-soda-powder-amazing-kitchen-remedy",
    subtitle: "Food-grade pure alkalizing remedy for acid balance & skin",
    description: "100% pure pharmaceutical and food-grade alkalizing powder. Restores optimal systemic pH, neutralizes hyperacidity, cleanses oral bacteria, and works as a versatile natural remedy.",
    benefits: [
      "Alkalizes the body and balances systemic acid-base pH",
      "Instant relief from sour stomach and acid indigestion",
      "Excellent natural oral gargle and tooth polisher",
      "Pure, additive-free, and chemical-free formulation"
    ],
    usageGuide: "Dissolve 1/2 teaspoon in a glass of warm water once daily, or use as directed.",
    price: 1200,
    originalPrice: 1500,
    stock: 80,
    inStock: true,
    isFeatured: false,
    isBestSeller: false,
    rating: 4.9,
    reviewCount: 24,
    image: "/images/products/vital-bicarbonate-of-soda-powder-amazing-kitchen-remedy.png",
    categorySlug: "detox-gut-kidney",
    categoryName: "Detox, Gut & Kidney Care"
  }
];

export const INITIAL_FAQS = [
  {
    id: "faq-1",
    question: "Are your medicines 100% natural and safe?",
    answer: "Yes, all Nature Vital formulations are 100% organic, botanical-based remedies produced under strict herbal medicine standards (Reg. No: PVT-KDS97JEY). They are free from harsh chemical additives, synthetic binders, or addictive compounds.",
    category: "Products",
    order: 1
  },
  {
    id: "faq-2",
    question: "How long does delivery take across Kenya?",
    answer: "We offer same-day delivery within Nairobi and surrounding areas (within 2-4 hours). For other counties across Kenya (Mombasa, Kisumu, Nakuru, Eldoret, Thika, etc.), delivery takes 24 hours via reliable courier services.",
    category: "Shipping",
    order: 2
  },
  {
    id: "faq-3",
    question: "How do I book a personalized consultation with Dr. Simon Kitusawa?",
    answer: "You can book a consultation directly through our website booking form, call our clinic line at +254 700 000 000, or send us a WhatsApp message. We conduct both in-person visits at our wellness center and virtual consultations.",
    category: "Consultations",
    order: 3
  },
  {
    id: "faq-4",
    question: "What payment methods do you accept?",
    answer: "We accept M-PESA (Till Number / Paybill), Cash on Delivery within Nairobi, Direct Bank Transfer, and major Credit/Debit cards.",
    category: "Payments",
    order: 4
  },
  {
    id: "faq-5",
    question: "Can I take your herbal remedies alongside conventional medicines?",
    answer: "During your personal consultation, our certified herbal practitioners review your medical history and current prescriptions to provide safe, non-interacting treatment plans.",
    category: "Medical",
    order: 5
  }
];

export const INITIAL_TESTIMONIALS = [
  {
    id: "test-1",
    name: "Grace Wanjiku",
    location: "Nairobi, Kenya",
    condition: "Fibroids & Heavy Bleeding",
    review: "I had 5cm fibroids and was scheduled for surgery. After 3 months on ClearBalance and Dr. Kitusawa's dietary plan, my ultrasound showed they had completely shrunk! No surgery needed. God bless Nature Vital.",
    rating: 5,
    date: "June 2026"
  },
  {
    id: "test-2",
    name: "David Ochieng",
    location: "Kisumu, Kenya",
    condition: "High Blood Pressure & Neuropathy",
    review: "BP Harmony and Nerve Flex changed my life. My numbness in my feet is gone and my blood pressure has normalized from 165/105 to 120/80 consistently.",
    rating: 5,
    date: "July 2026"
  },
  {
    id: "test-3",
    name: "Mary Mwangi",
    location: "Nakuru, Kenya",
    condition: "Severe Ulcers & Acid Reflux",
    review: "GutHarmony gave me relief in just 4 days when pharmaceutical antacids failed for years. I can finally eat comfortably without burning pain.",
    rating: 5,
    date: "August 2026"
  }
];

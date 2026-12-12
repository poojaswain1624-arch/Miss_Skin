export interface LensCenterConfig {
  x: number;
  y: number;
}

/**
 * Measured optical centre (x%, y%) of each layer's glass lens on the cropped 16:9 canvas.
 * Used as CSS transform-origin during the GSAP push-in sequence.
 */
export const HERO_LENS_CENTERS = {
  portrait: { x: 65, y: 42 },
  cheekLens: { x: 64.5, y: 39.5 },
  texture: { x: 53, y: 52.5 },
  collagen: { x: 53, y: 53.5 },
} as const satisfies Record<string, LensCenterConfig>;

export interface DepthLayer {
  id: string;
  depthLabel: string;
  depthMm: string;
  title: string;
  caption: string;
  imageKey: "01-portrait" | "02-cheek-lens" | "03-skin-texture" | "04-collagen";
  /** Percentage coordinates of the glass magnifier lens centre on the 16:9 canvas */
  lensCenter: LensCenterConfig;
  lensOrigin: string;
  scrollRange: string;
}

export const DEPTH_LAYERS: DepthLayer[] = [
  {
    id: "surface",
    depthLabel: "Surface",
    depthMm: "0.0 mm",
    title: "Epidermal Surface",
    caption: "Living tone, natural barrier light, and outward skin clarity.",
    imageKey: "01-portrait",
    lensCenter: HERO_LENS_CENTERS.portrait,
    lensOrigin: `${HERO_LENS_CENTERS.portrait.x}% ${HERO_LENS_CENTERS.portrait.y}%`,
    scrollRange: "0.00 – 0.25",
  },
  {
    id: "cheek-lens",
    depthLabel: "Surface Lens",
    depthMm: "0.2 mm",
    title: "Clinical Observation",
    caption: "Optical evaluation of hydration, pigment balance, and pore quietness.",
    imageKey: "02-cheek-lens",
    lensCenter: HERO_LENS_CENTERS.cheekLens,
    lensOrigin: `${HERO_LENS_CENTERS.cheekLens.x}% ${HERO_LENS_CENTERS.cheekLens.y}%`,
    scrollRange: "0.25 – 0.52",
  },
  {
    id: "texture",
    depthLabel: "Texture",
    depthMm: "0.6 mm",
    title: "Micro-Relief & Barrier",
    caption: "Surface corneocytes, lipid barrier integrity, and follicular pathways.",
    imageKey: "03-skin-texture",
    lensCenter: HERO_LENS_CENTERS.texture,
    lensOrigin: `${HERO_LENS_CENTERS.texture.x}% ${HERO_LENS_CENTERS.texture.y}%`,
    scrollRange: "0.52 – 0.78",
  },
  {
    id: "dermis",
    depthLabel: "Dermis",
    depthMm: "1.8 mm",
    title: "Dermal Collagen Matrix",
    caption: "Interwoven collagen fibres, elastin resilience, and microvascular flow.",
    imageKey: "04-collagen",
    lensCenter: HERO_LENS_CENTERS.collagen,
    lensOrigin: `${HERO_LENS_CENTERS.collagen.x}% ${HERO_LENS_CENTERS.collagen.y}%`,
    scrollRange: "0.78 – 1.00",
  },
];

export interface SkinConcern {
  id: string;
  slug: string;
  name: string;
  layerTag: string;
  depthMm: string;
  summary: string;
  recommendedApproach: string;
  imageKey:
    | "concernAcne"
    | "concernPigmentation"
    | "concernLaserHair"
    | "concernHydrafacial"
    | "concernHifu";
}

export const SKIN_CONCERNS: SkinConcern[] = [
  {
    id: "acne",
    slug: "acne-and-acne-scars",
    name: "Acne & Acne Scars",
    layerTag: "Follicular & Dermal",
    depthMm: "0.5 – 1.4 mm",
    summary:
      "Active breakouts, post-acne marks, and textured scarring assessed by grade, skin sensitivity, and medical history.",
    recommendedApproach:
      "Medical acne management, targeted chemical peels, or MNRF after active inflammation settles.",
    imageKey: "concernAcne",
  },
  {
    id: "pigmentation",
    slug: "pigmentation-and-melasma",
    name: "Pigmentation & Melasma",
    layerTag: "Epidermal – Dermal Junction",
    depthMm: "0.2 – 0.8 mm",
    summary:
      "Sun tan, melasma patches, and uneven tone evaluated under dermatoscopy to differentiate epidermal and dermal pigment.",
    recommendedApproach:
      "Barrier-first photoprotection, prescription topicals, Q-switched laser toning, or gentle peels.",
    imageKey: "concernPigmentation",
  },
  {
    id: "laser-hair",
    slug: "laser-hair-reduction",
    name: "Laser Hair Reduction",
    layerTag: "Follicular Bulb",
    depthMm: "1.2 – 2.0 mm",
    summary:
      "Long-term reduction of unwanted facial or body hair calibrated carefully for Indian Fitzpatrick skin phototypes.",
    recommendedApproach:
      "Medical-grade diode laser protocols with integrated epidermal cooling over staged growth cycles.",
    imageKey: "concernLaserHair",
  },
  {
    id: "hydrafacial",
    slug: "hydrafacial",
    name: "Hydrafacial",
    layerTag: "Stratum Corneum",
    depthMm: "0.1 mm",
    summary:
      "Dullness, congestion, and dehydrated barrier skin needing gentle extraction and antioxidant infusion without downtime.",
    recommendedApproach:
      "Multi-step vortex cleansing, mild exfoliation, and tailored hydrating serums suited to oily or dry skin.",
    imageKey: "concernHydrafacial",
  },
  {
    id: "hifu",
    slug: "hifu",
    name: "HIFU",
    layerTag: "Deep Dermis & SMAS",
    depthMm: "1.5 – 4.5 mm",
    summary:
      "Early jawline laxity, mid-face softening, and loss of contour evaluated for non-surgical ultrasound lifting suitability.",
    recommendedApproach:
      "Focused ultrasound energy placed at precise dermal depths to encourage gradual collagen remodelling.",
    imageKey: "concernHifu",
  },
];

export const ABOUT_PILLARS = [
  {
    number: "01",
    title: "Doctor-Led Consultations",
    description:
      "Every patient is first seen by a qualified dermatologist who examines the skin in person, reviews current medicines and medical history, and explains all options—including when no procedure is needed.",
  },
  {
    number: "02",
    title: "Transparent Fees",
    description:
      "Clear session estimates, realistic timelines, and expected maintenance are discussed openly before any procedure begins—never pressured packages or surprise add-ons.",
  },
  {
    number: "03",
    title: "Clinical Equipment",
    description:
      "Treatments rely on calibrated medical devices suited for Indian skin tones, including medical diode laser, Q-switched laser systems, and clinical dermatoscopy for accurate diagnosis.",
  },
];

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  isTodo: boolean;
  note: string;
}

export const CLINIC_STATS: StatItem[] = [
  {
    id: "patients",
    label: "Happy Patients",
    value: 12000,
    suffix: "+",
    isTodo: true,
    note: "TODO: Confirm verified patient count with Misskin clinic",
  },
  {
    id: "appointments",
    label: "Online Appointments",
    value: 4500,
    suffix: "+",
    isTodo: true,
    note: "TODO: Confirm verified online booking count with Misskin clinic",
  },
  {
    id: "experience",
    label: "Years of Experience",
    value: 10,
    suffix: "+",
    isTodo: true,
    note: "TODO: Confirm cumulative clinical years with Misskin clinic",
  },
  {
    id: "team",
    label: "Doctors and Staff",
    value: 25,
    suffix: "+",
    isTodo: true,
    note: "TODO: Confirm verified doctor & clinical team count across branches",
  },
];

export interface TreatmentItem {
  id: string;
  slug: string;
  name: string;
  depthTag: string;
  shortDesc: string;
  fullDesc: string;
  concernSlugs: string[];
  imageKey:
    | "treatmentHydrafacial"
    | "treatmentHifu"
    | "treatmentPeel"
    | "treatmentLaser"
    | "treatmentMnrf"
    | "treatmentIv";
  details: {
    sessionTime: string;
    downtime: string;
    suitability: string;
  };
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: "hydrafacial",
    slug: "hydrafacial",
    name: "Hydrafacial",
    depthTag: "0.1 mm · Surface Hydration",
    shortDesc: "Deep cleansing and hydration for glowing, refreshed skin.",
    fullDesc:
      "A medical-grade, multi-step vortex hydradermabrasion ritual that gently clears congested pores, lifts dead corneocytes, and replenishes barrier hydration with soothing peptides and antioxidants.",
    concernSlugs: ["hydrafacial", "acne-and-acne-scars"],
    imageKey: "treatmentHydrafacial",
    details: {
      sessionTime: "45–60 minutes",
      downtime: "Minimal to none",
      suitability: "Oily, congested, dull, or dehydrated skin after barrier check.",
    },
  },
  {
    id: "hifu",
    slug: "hifu",
    name: "HIFU",
    depthTag: "1.5 – 4.5 mm · Deep Dermis & SMAS",
    shortDesc: "Lift and tighten skin without surgery.",
    fullDesc:
      "High-Intensity Focused Ultrasound delivers calibrated thermal micro-zones to deep dermal and fibromuscular layers, gradually encouraging natural neocollagenesis and gentle contour support without incisions.",
    concernSlugs: ["hifu"],
    imageKey: "treatmentHifu",
    details: {
      sessionTime: "45–75 minutes",
      downtime: "Mild temporary warmth or tenderness",
      suitability: "Mild-to-moderate skin laxity along jawline, cheeks, or neck.",
    },
  },
  {
    id: "chemical-peel",
    slug: "chemical-peel",
    name: "Chemical Peel",
    depthTag: "0.2 – 0.5 mm · Epidermal Renewal",
    shortDesc: "Pigmentation, acne marks, uneven tone.",
    fullDesc:
      "Dermatologist-selected organic acids (such as salicylic, mandelic, glycolic, or lactic formulations) matched carefully to Indian skin phototypes to brighten post-acne hyperpigmentation and refine surface clarity.",
    concernSlugs: ["pigmentation-and-melasma", "acne-and-acne-scars"],
    imageKey: "treatmentPeel",
    details: {
      sessionTime: "25–35 minutes",
      downtime: "Mild flaking for 2–4 days depending on peel depth",
      suitability: "Post-inflammatory pigmentation, melasma adjunct care, mild acne.",
    },
  },
  {
    id: "laser-hair-removal",
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    depthTag: "1.8 mm · Follicular Target",
    shortDesc: "Smooth skin with advanced laser hair reduction.",
    fullDesc:
      "Targeted diode laser wavelengths selectively heat hair follicles while chilled sapphire contact tips safeguard surrounding melanin-rich epidermis, reducing ingrowns and coarse regrowth over planned sessions.",
    concernSlugs: ["laser-hair-reduction"],
    imageKey: "treatmentLaser",
    details: {
      sessionTime: "15–60 minutes by area",
      downtime: "Mild temporary perifollicular redness",
      suitability: "Assessed for hair thickness, skin tone, and hormonal factors.",
    },
  },
  {
    id: "mnrf",
    slug: "mnrf",
    name: "MNRF",
    depthTag: "0.8 – 2.0 mm · Dermal Remodelling",
    shortDesc: "Acne scars, pores, skin texture.",
    fullDesc:
      "Microneedling Radiofrequency pairs insulated gold-tipped micro-needles with controlled thermal RF energy directly in the dermis, triggering deep collagen remodelling for depressed acne scars and enlarged pores with minimal epidermal disruption.",
    concernSlugs: ["acne-and-acne-scars"],
    imageKey: "treatmentMnrf",
    details: {
      sessionTime: "45–60 minutes with topical numbing",
      downtime: "1–3 days of mild erythema",
      suitability: "Atrophic acne scars, textural irregularity, and lax pores.",
    },
  },
  {
    id: "iv-glutathione",
    slug: "iv-glutathione",
    name: "IV Glutathione",
    depthTag: "Systemic Antioxidant Support",
    shortDesc: "Antioxidant wellness infusion under medical supervision.",
    fullDesc:
      "Doctor-reviewed intravenous antioxidant formulation administered in a calm clinical setting following baseline medical history screening, liver/renal review where indicated, and realistic expectation counselling.",
    concernSlugs: ["pigmentation-and-melasma"],
    imageKey: "treatmentIv",
    details: {
      sessionTime: "30–45 minutes",
      downtime: "None",
      suitability: "Offered strictly after physician screening and medical clearance.",
    },
  },
];

export const VISIT_STEPS = [
  {
    step: "01",
    title: "Book an Appointment",
    description:
      "Call our front desk, submit an online booking request, or walk in during clinic hours at any of our Bangalore branches.",
  },
  {
    step: "02",
    title: "Meet the Dermatologist",
    description:
      "Your skin is examined closely in person—often with dermatoscopy—while we review your medical history, current skincare, medicines, and personal goals.",
  },
  {
    step: "03",
    title: "Diagnosis & Clear Plan",
    description:
      "We explain the likely root cause, suitable options (or why no intervention is needed), expected number of sessions, transparent costs, and possible side effects.",
  },
  {
    step: "04",
    title: "Treatment & Follow-Up",
    description:
      "If you choose to proceed, your session is performed safely with written aftercare instructions and a scheduled clinical review date.",
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  credentials: string;
  bio: string;
  focus: string;
  branch: string;
  imageKey?: "docFeatured" | "docChetan";
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: "dr-chetan-k",
    name: "Dr. Chetan K",
    initials: "CK",
    specialty: "Consultant Dermatologist, MD",
    credentials: "MBBS · MD (Dermatology)",
    bio: "Leads patient care at Misskin. Every treatment begins with a thorough skin examination and a clear explanation of your options.",
    focus: "Clinical dermatology, acne scar revision, and diagnostic dermatoscopy.",
    branch: "Bengaluru Clinics",
    imageKey: "docFeatured",
  },
];

export interface MachineItem {
  id: string;
  name: string;
  badges: Array<{ label: string; highlight?: boolean }>;
  description: string;
  imageKey:
    | "machineHydrafacial"
    | "machineXlrf"
    | "machineFireXel"
    | "machineUltraformer"
    | "machineAmiea"
    | "machineWingderm";
}

export const ADVANCED_MACHINES: MachineItem[] = [
  {
    id: "hydrafacial",
    name: "HydraFacial",
    badges: [{ label: "US FDA-approved" }],
    description:
      "Patented 3-step hydradermabrasion — deep cleanse, extract and hydrate for an instant glow with no downtime.",
    imageKey: "machineHydrafacial",
  },
  {
    id: "xlrf",
    name: "XL:RF Microneedling RF",
    badges: [
      { label: "First time in India", highlight: true },
      { label: "US FDA-approved" },
    ],
    description:
      "Fractional radiofrequency microneedling that lifts, tightens and smooths acne scars with minimal downtime.",
    imageKey: "machineXlrf",
  },
  {
    id: "fire-xel",
    name: "Fire-Xel Fractional CO₂",
    badges: [{ label: "US FDA-approved" }],
    description:
      "Fractional CO₂ resurfacing for scars, open pores, pigmentation and all-over skin renewal.",
    imageKey: "machineFireXel",
  },
  {
    id: "ultraformer",
    name: "Ultraformer MPT (HIFU)",
    badges: [
      { label: "First time in India", highlight: true },
      { label: "US FDA-approved" },
    ],
    description:
      "Micro-focused ultrasound for non-surgical lifting and contouring of the face and neck — no downtime.",
    imageKey: "machineUltraformer",
  },
  {
    id: "amiea",
    name: "Amiea Med",
    badges: [{ label: "Precision device" }],
    description:
      "German-engineered precision device for micropigmentation and nano skin infusion treatments.",
    imageKey: "machineAmiea",
  },
  {
    id: "wingderm",
    name: "WingDerm Diode Laser",
    badges: [{ label: "US FDA-approved" }],
    description:
      "Virtually painless full-body diode laser hair removal, safe and effective for all skin types and tones.",
    imageKey: "machineWingderm",
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  imageKey: "testimonialPreethi" | "testimonialRani";
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "preethi",
    name: "Preethi Srinivas",
    role: "Actress",
    quote:
      "The team explained my skin concerns clearly and suggested a personalised treatment plan. I really appreciated their professional care and guidance.",
    imageKey: "testimonialPreethi",
  },
  {
    id: "rani",
    name: "Rani Agarwal",
    role: "Influencer",
    quote:
      "My experience at Misskin was smooth and comfortable. The staff were friendly, the clinic was hygienic, and the treatment process was well explained.",
    imageKey: "testimonialRani",
  },
];

export interface BlogArticle {
  id: string;
  title: string;
  readTime: string;
  category: string;
  excerpt: string;
  body: string[];
  imageKey: "blogAcne" | "blogBarrier" | "blogCarbonPeel" | "blogHydrafacial";
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "acne-treatment-bangalore",
    title: "Acne Treatment in Bangalore: Causes & Options",
    readTime: "4 min read",
    category: "Medical Dermatology",
    excerpt:
      "Understanding why recurring breakouts happen in humid-to-dry city weather and how dermatologists stage topical care before procedural options.",
    body: [
      "Recurring acne rarely stems from a single factor. Sebum composition, follicular keratinisation, urban particulate buildup, hormonal shifts, and occlusive products all interact differently across skin types.",
      "During a Misskin consultation, your dermatologist differentiates comedonal, inflammatory, and hormonal patterns before pairing prescription topicals with targeted in-clinic therapies like salicylic peels or MNRF for lingering scars.",
    ],
    imageKey: "blogAcne",
  },
  {
    id: "damaged-skin-barrier",
    title: "Damaged Skin Barrier: Causes, Signs and How to Restore Your Skin",
    readTime: "5 min read",
    category: "Barrier Science",
    excerpt:
      "Stinging after moisturiser, sudden flaking, and tight redness are classic signs of over-exfoliation and disrupted stratum corneum lipids.",
    body: [
      "Over-layering strong actives—retinoids, AHAs, and physical scrubs—strips intercellular ceramides and free fatty acids, increasing transepidermal water loss.",
      "Restoration begins by pausing unnecessary actives, switching to non-stripping cleansers, rebuilding with physiological lipid ratios, and reintroducing targeted care only once comfort returns.",
    ],
    imageKey: "blogBarrier",
  },
  {
    id: "carbon-laser-peel",
    title: "Carbon Laser Peel for Oily Skin: Benefits & Treatment Guide",
    readTime: "4 min read",
    category: "Laser Dermatology",
    excerpt:
      "How medical carbon suspension paired with Q-switched wavelengths helps refine excess surface oil, congestion, and mild post-blemish dullness.",
    body: [
      "A thin layer of pharmaceutical carbon binds to surface sebum and debris inside dilated pores before short-pulsed Q-switched laser passes gently photo-evaporate the carbon particles.",
      "Your dermatologist evaluates melasma risk, sensitivity, and active acne first to ensure fluence parameters suit melanin-rich Indian skin safely.",
    ],
    imageKey: "blogCarbonPeel",
  },
  {
    id: "hydrafacial-oily-skin",
    title: "HydraFacial for Oily Skin: Benefits, Process and Suitability",
    readTime: "4 min read",
    category: "Clinical Aesthetics",
    excerpt:
      "Why oily and combination skin still needs balanced water-binding hydration alongside gentle suction extraction.",
    body: [
      "Harsh astringents often trigger rebound oiliness by dehydrating the surface barrier. Vortex hydradermabrasion clears oxidised sebum from congested pores without manual squeezing trauma.",
      "Depending on whether active cysts or barrier sensitivity are present, your doctor adjusts exfoliation strength or suggests deferring until active breakouts calm.",
    ],
    imageKey: "blogHydrafacial",
  },
];

export interface ClinicBranch {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
  mapsUrl: string;
  embedUrl: string;
  coordinatesLabel: string;
}

export const CLINIC_BRANCHES: ClinicBranch[] = [
  {
    id: "jayanagar",
    name: "Jayanagar",
    area: "4th T Block East, Bengaluru",
    address:
      "5th Floor, Sravanthi Plaza, 53, 16th Main Road, 4th T Block East, Pattabhirama Nagar, Jayanagar, Bengaluru, Karnataka 560041",
    phone: "+91 95386 66485",
    hours: "10 AM to 8 PM, Monday to Sunday",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Misskin+Skin+Clinic+Sravanthi+Plaza+Jayanagar+Bengaluru+560041",
    embedUrl:
      "https://maps.google.com/maps?q=Sravanthi+Plaza+53+16th+Main+Road+Jayanagar+Bengaluru+560041&t=m&z=16&output=embed&iwloc=near",
    coordinatesLabel: "12.9250° N, 77.5838° E",
  },
  {
    id: "rr-nagar",
    name: "RR Nagar",
    area: "BEML Layout, Bengaluru",
    address:
      "1st Floor, Jawaharlal Nehru Road, BEML Layout 3rd Stage, Rajarajeshwari Nagar, Bengaluru, Karnataka 560098",
    phone: "+91 95386 66485",
    hours: "10 AM to 8 PM, Monday to Sunday",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Misskin+Skin+Clinic+BEML+Layout+Rajarajeshwari+Nagar+Bengaluru+560098",
    embedUrl:
      "https://maps.google.com/maps?q=Jawaharlal+Nehru+Road+BEML+Layout+3rd+Stage+Rajarajeshwari+Nagar+Bengaluru+560098&t=m&z=16&output=embed&iwloc=near",
    coordinatesLabel: "12.9279° N, 77.5205° E",
  },
  {
    id: "hrbr-layout",
    name: "HRBR Layout",
    area: "Kalyan Nagar, Bengaluru",
    address:
      "2JCQ+XR, HRBR Layout 2nd Block, HRBR Layout, Kalyan Nagar, Bengaluru, Karnataka 560043",
    phone: "+91 95386 66485",
    hours: "10 AM to 8 PM, Monday to Sunday",
    mapsUrl: "https://maps.app.goo.gl/F8QkGZc7Vsf1uhRs7",
    embedUrl:
      "https://maps.google.com/maps?q=misskin+hrbr+layout+bengaluru&t=m&z=17&output=embed&iwloc=near",
    coordinatesLabel: "13.0224° N, 77.6396° E",
  },
  {
    id: "sadashivanagar",
    name: "Sadashivanagar",
    area: "Armane Nagar, Bengaluru",
    address:
      "2nd Floor, Princeton Court, 372, 13th Cross Road, Sadashiva Nagar, Bengaluru, Karnataka 560080",
    phone: "+91 95386 66485",
    hours: "10 AM to 8 PM, Monday to Sunday",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Misskin+Skin+Clinic+Princeton+Court+Sadashivanagar+Bengaluru+560080",
    embedUrl:
      "https://maps.google.com/maps?q=Princeton+Court+372+13th+Cross+Road+Sadashiva+Nagar+Bengaluru+560080&t=m&z=16&output=embed&iwloc=near",
    coordinatesLabel: "13.0068° N, 77.5813° E",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "lhr-safe",
    question: "Is laser hair removal safe for Indian skin?",
    answer:
      "Yes, when performed with medical-grade diode or Nd:YAG systems calibrated specifically for melanin-rich Indian phototypes (Fitzpatrick III–V). Before starting, a dermatologist assesses your skin tone, hair thickness, and recent sun exposure, and uses chilled contact cooling to protect the surrounding epidermis.",
  },
  {
    id: "lhr-sessions",
    question: "How many laser hair removal sessions will I need?",
    answer:
      "Most patients require 6 to 8 sessions spaced 4 to 6 weeks apart because laser energy targets follicles only during their active anagen growth phase. Hormonal factors such as PCOS may require periodic maintenance sessions, which your dermatologist will discuss transparently during consultation.",
  },
  {
    id: "active-acne-scars",
    question: "Do you treat active acne and acne scars?",
    answer:
      "Yes. We treat active acne first using medical prescriptions, barrier-safe skincare, and targeted clinical peels so new breakouts settle. Once active inflammation is controlled, we address lingering post-acne marks and pitted scars with tailored procedures such as MNRF, chemical peels, or laser resurfacing.",
  },
];

export const CLINIC_CONTACT = {
  brandName: "Misskin",
  legalTitle: "Miss Skin Clinic Bangalore",
  phoneDisplay: "+91 95386 66485",
  phoneHref: "tel:+919538666485",
  email: "reachus@misskin.in",
  hours: "10 AM to 8 PM, Monday to Sunday",
  instagramHandle: "@misskin_clinics",
  instagramUrl: "https://www.instagram.com/misskin_clinics/",
  youtubeHandle: "@MissSkinClinic",
  youtubeUrl: "https://www.youtube.com/@MissSkinClinic",
  disclaimer: "Results vary. Treatment is advised only after dermatologist consultation.",
};

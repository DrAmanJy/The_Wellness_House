import {
  STOREFRONT_PRODUCTS,
  getStorefrontProductBySlug,
  type StorefrontProduct,
} from "./storefront-catalog";

export type FeatureIconKey =
  | "shield"
  | "bone"
  | "zap"
  | "leaf"
  | "sparkles"
  | "smile"
  | "heart"
  | "eye"
  | "droplets"
  | "pill"
  | "brain"
  | "sun"
  | "check";

export interface IconFeatureItem {
  label: string;
  icon: FeatureIconKey;
}

export interface EmbeddedBenefitRow {
  title: string;
  description: string;
  icon: FeatureIconKey;
}

export interface SupplementFactRow {
  nutrient: string;
  amountPerServing: string;
  rdaPercent: string;
}

export interface StatProofCard {
  metric: string;
  label: string;
  caption: string;
}

export interface PainPointCard {
  title: string;
  caption: string;
  imageUrl: string;
}

export interface NumberedSupportCard {
  number: string;
  title: string;
  description: string;
  icon: FeatureIconKey;
}

export interface KeyIngredientCell {
  categoryTag: string;
  title: string;
  benefit: string;
  icon: FeatureIconKey;
}

export interface ProductDetailProfile {
  /** Hero gallery images (5+ slots) */
  galleryImages: string[];
  /** Hero buy-box copy */
  tagline: string;
  heroDescription: string;
  unitSpecTag: string;
  promoBanner: string;
  mrpPrice: number;
  savingsAmount: number;
  perServingText: string;
  featureStrip: IconFeatureItem[];
  embeddedBenefits: EmbeddedBenefitRow[];
  ingredientsList: string[];
  cleanBaseIngredients: string;
  servingSizeLabel: string;
  supplementFacts: SupplementFactRow[];
  /** Section 2: Editorial Health Story & Stats */
  lifestyleBannerUrl: string;
  editorialHeadlineLead: string;
  editorialHeadlineHighlight: string;
  editorialParagraphs: [string, string];
  statProofCards: StatProofCard[];
  painPointCards: PainPointCard[];
  chartHeadline: string;
  chartDescription: string;
  chartPositiveLabel: string;
  chartNegativeLabel: string;
  /** Section 3: Introducing & 01-04 Support Grid */
  introducingTitle: string;
  introducingSubtitle: string;
  introducingBannerUrl: string;
  supportIntroHeading: string;
  supportIntroSubtitle: string;
  numberedSupportCards: NumberedSupportCard[];
  /** Section 4: 3x2 Hairline Nutrient Grid */
  ingredientsGridTitle: string;
  keyIngredientCells: KeyIngredientCell[];
  /** Section 5: Non-Rx Related Cross-Sells */
  relatedSlugs: string[];
}

const EDITORIAL_IMAGES = {
  familyBanner: "/images/editorial/family-wellness-banner.jpg",
  painBreakfast: "/images/editorial/pain-breakfast.jpg",
  painAfternoon: "/images/editorial/pain-afternoon.jpg",
  painSeasonal: "/images/editorial/pain-seasonal.jpg",
  introducingGummies: "/images/editorial/introducing-kids-gummies.jpg",
};

const KIDS_MULTIVITAMIN_PROFILE: ProductDetailProfile = {
  galleryImages: [
    "/images/products/kids-multivitamin-gummies/front.webp",
    "/images/products/kids-multivitamin-gummies/jars.webp",
    EDITORIAL_IMAGES.introducingGummies,
    "/images/hero-showcase.jpg",
    EDITORIAL_IMAGES.familyBanner,
    EDITORIAL_IMAGES.painBreakfast,
    EDITORIAL_IMAGES.painAfternoon,
    EDITORIAL_IMAGES.painSeasonal,
    "/images/products/eye-care-gummies/jars.webp",
  ],
  tagline: "Stronger Immunity. Better Growth.",
  heroDescription:
    "Ten essential vitamins and minerals in a tasty, pectin-based strawberry gummy—formulated to support daily immunity, bone growth, and school-day focus.",
  unitSpecTag: "1 Bottle • 30 Strawberry Gummies",
  promoBanner:
    "Free Delivery on Orders Above ₹499 · Lab-Tested & FSSAI Certified",
  mrpPrice: 899,
  savingsAmount: 200,
  perServingText: "₹23 / gummy",
  featureStrip: [
    { label: "Immunity Shield", icon: "shield" },
    { label: "Bone Strength", icon: "bone" },
    { label: "Active Focus", icon: "brain" },
    { label: "100% Fruit Pectin", icon: "leaf" },
    { label: "No Artificial Dyes", icon: "sparkles" },
  ],
  embeddedBenefits: [
    {
      title: "EVERYDAY IMMUNITY",
      description:
        "Vitamins C, D3 & Zinc strengthen natural immune defenses year-round.",
      icon: "shield",
    },
    {
      title: "STRONG BONES & TEETH",
      description:
        "Plant-sourced Vitamin D3 supports calcium absorption for growing bones.",
      icon: "bone",
    },
    {
      title: "ENERGY & SCHOOL FOCUS",
      description:
        "Essential B-Complex vitamins fuel steady daytime energy without sugar crashes.",
      icon: "zap",
    },
    {
      title: "FUSSY-EATER FRIENDLY",
      description:
        "Bridges daily nutritional gaps in a natural strawberry chew kids love.",
      icon: "smile",
    },
  ],
  ingredientsList: [
    "Vitamin C (Ascorbic Acid) — 40mg",
    "Plant-Sourced Vitamin D3 (Cholecalciferol) — 400 IU",
    "Vitamin A (Retinyl Palmitate) — 300mcg",
    "Vitamin E (d-Alpha Tocopherol) — 5mg",
    "Zinc (Zinc Citrate) — 3mg",
    "B-Complex (B3, B5, B6, Folate B9, B12)",
  ],
  cleanBaseIngredients:
    "100% vegetarian citrus fruit pectin, organic tapioca syrup, raw cane sweetener (1.5g/gummy), natural strawberry extract, and black carrot juice concentrate. Zero animal gelatin, zero artificial dyes, and gluten-free.",
  servingSizeLabel: "1 Strawberry Pectin Gummy (3g)",
  supplementFacts: [
    { nutrient: "Vitamin A", amountPerServing: "300 mcg", rdaPercent: "60%" },
    { nutrient: "Vitamin C", amountPerServing: "40 mg", rdaPercent: "100%" },
    { nutrient: "Vitamin D3 (Plant Lichen)", amountPerServing: "400 IU", rdaPercent: "100%" },
    { nutrient: "Vitamin E", amountPerServing: "5 mg", rdaPercent: "65%" },
    { nutrient: "Vitamin B3 (Niacinamide)", amountPerServing: "6 mg", rdaPercent: "55%" },
    { nutrient: "Vitamin B5", amountPerServing: "2.5 mg", rdaPercent: "62%" },
    { nutrient: "Vitamin B6", amountPerServing: "0.9 mg", rdaPercent: "75%" },
    { nutrient: "Folate (Vitamin B9)", amountPerServing: "100 mcg", rdaPercent: "50%" },
    { nutrient: "Vitamin B12", amountPerServing: "1.2 mcg", rdaPercent: "100%" },
    { nutrient: "Zinc", amountPerServing: "3 mg", rdaPercent: "45%" },
  ],
  lifestyleBannerUrl: EDITORIAL_IMAGES.familyBanner,
  editorialHeadlineLead: "Daily nutrition does more than fill tummies.",
  editorialHeadlineHighlight:
    "What kids eat today shapes how they grow tomorrow.",
  editorialParagraphs: [
    "Between rushed school mornings, selective appetites, and convenience snacks, even well-planned family meals frequently miss critical micronutrients. Over time, small daily shortfalls in Vitamin D3, Zinc, and B-vitamins can show up as low afternoon stamina or frequent seasonal sniffles.",
    "Kids Multivitamin Gummies make daily nutritional insurance effortless. Each fruit-pectin chew delivers 10 lab-verified vitamins and minerals in child-friendly dosages—with a natural strawberry taste kids look forward to every morning.",
  ],
  statProofCards: [
    {
      metric: "70%+",
      label: "MICRONUTRIENT GAPS",
      caption: "of school-age children fall short on key daily vitamins.",
    },
    {
      metric: "100%",
      label: "PLANT-BASED PECTIN",
      caption: "zero animal gelatin, gentle on growing stomachs.",
    },
    {
      metric: "10+",
      label: "ESSENTIAL NUTRIENTS",
      caption: "precisely dosed per gummy for everyday growth.",
    },
    {
      metric: "FSSAI",
      label: "LAB TESTED & VERIFIED",
      caption: "tested for purity, potency, and heavy-metal safety.",
    },
  ],
  painPointCards: [
    {
      title: "Picky at breakfast.",
      caption: "Half-finished plates leave kids missing vital morning nutrients.",
      imageUrl: EDITORIAL_IMAGES.painBreakfast,
    },
    {
      title: "Tired after school.",
      caption: "Low B-vitamins and iron absorption lead to afternoon fatigue.",
      imageUrl: EDITORIAL_IMAGES.painAfternoon,
    },
    {
      title: "Seasonal sick days.",
      caption: "Developing immune systems need consistent daily zinc and Vitamin C.",
      imageUrl: EDITORIAL_IMAGES.painSeasonal,
    },
  ],
  chartHeadline: "Growing bodies run fast. Daily diets often fall behind.",
  chartDescription:
    "Consistent morning supplementation keeps cellular micronutrient levels steady from first bell through evening playtime—closing the everyday dietary gap without sugar spikes.",
  chartPositiveLabel: "With Daily Multivitamin",
  chartNegativeLabel: "Unfilled Diet Gap",
  introducingTitle: "Introducing Kids Multivitamin Gummies",
  introducingSubtitle: "Daily family nutrition, made simple.",
  introducingBannerUrl: EDITORIAL_IMAGES.introducingGummies,
  supportIntroHeading:
    "What Kids Multivitamin Gummies support. From morning to bedtime.",
  supportIntroSubtitle:
    "Clean, balanced daily micronutrients formulated specifically for growing kids ages 4 and up.",
  numberedSupportCards: [
    {
      number: "01",
      title: "Immune System Resilience",
      description:
        "Supports year-round defense against everyday school germs.",
      icon: "shield",
    },
    {
      number: "02",
      title: "Healthy Bone & Height Growth",
      description:
        "Delivers daily Vitamin D3 for strong bones and teeth.",
      icon: "bone",
    },
    {
      number: "03",
      title: "Brain & Daytime Focus",
      description:
        "B6, B9 & B12 support memory, mood, and classroom concentration.",
      icon: "brain",
    },
    {
      number: "04",
      title: "Clean, Gentle Digestion",
      description:
        "Made with natural fruit pectin and zero artificial food dyes.",
      icon: "leaf",
    },
  ],
  ingredientsGridTitle: "Six key nutrients. Each with a purpose.",
  keyIngredientCells: [
    {
      categoryTag: "VITAMIN",
      title: "Vitamin C – 40mg",
      benefit:
        "Boosts immune cell response and supports healthy skin and gums.",
      icon: "shield",
    },
    {
      categoryTag: "VITAMIN",
      title: "Vitamin D3 – 400 IU",
      benefit:
        "Plant-sourced D3 for strong bones, teeth, and calcium absorption.",
      icon: "sun",
    },
    {
      categoryTag: "MINERAL",
      title: "Zinc – 3mg",
      benefit:
        "Essential trace mineral for immune defense and healthy cellular growth.",
      icon: "sparkles",
    },
    {
      categoryTag: "VITAMIN",
      title: "Vitamin A – 300mcg",
      benefit:
        "Supports healthy vision, eye protection, and immune function.",
      icon: "eye",
    },
    {
      categoryTag: "VITAMIN COMPLEX",
      title: "B-Complex (B3, B6, B9, B12)",
      benefit:
        "Converts food into steady daytime energy and supports brain focus.",
      icon: "zap",
    },
    {
      categoryTag: "CLEAN BASE",
      title: "Natural Fruit Pectin",
      benefit:
        "100% vegetarian, gelatin-free base infused with real strawberry flavour.",
      icon: "leaf",
    },
  ],
  relatedSlugs: [
    "kids-protein-powder",
    "eye-care-gummies",
    "woman-multivitamin-gummies",
  ],
};

function buildGallery(p: StorefrontProduct): string[] {
  const base =
    p.galleryImages && p.galleryImages.length > 0
      ? [...p.galleryImages]
      : p.imageUrl
        ? [p.imageUrl]
        : [];
  const extras = [
    "/images/hero-showcase.jpg",
    EDITORIAL_IMAGES.familyBanner,
    EDITORIAL_IMAGES.introducingGummies,
    EDITORIAL_IMAGES.painBreakfast,
    EDITORIAL_IMAGES.painAfternoon,
  ];
  for (const img of extras) {
    if (!base.includes(img)) base.push(img);
  }
  return base;
}

function buildGenericWellnessProfile(p: StorefrontProduct): ProductDetailProfile {
  const mrpPrice = Math.round(p.price * 1.25);
  const savingsAmount = Math.max(mrpPrice - p.price, 50);
  const countMatch = p.packSize.match(/\d+/);
  const unitCount = countMatch ? Number(countMatch[0]) : 30;
  const isPowder = p.category === "Protein";
  const perServing = isPowder
    ? `₹${Math.round(p.price / 10)} / serving`
    : p.rxRequired
      ? `₹${Math.round(p.price / Math.max(unitCount, 1))} / unit`
      : `₹${Math.round(p.price / Math.max(unitCount, 1))} / serving`;

  const relatedSlugs = STOREFRONT_PRODUCTS.filter(
    (other) => !other.rxRequired && other.slug !== p.slug,
  )
    .slice(0, 3)
    .map((o) => o.slug);

  const ingredientParts = p.activeIngredients
    .split(/[,&+]/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    galleryImages: buildGallery(p),
    tagline: p.flavour
      ? `${p.flavour} · ${p.category} Support.`
      : `${p.format || p.category} · Targeted Daily Care.`,
    heroDescription: p.benefit,
    unitSpecTag: `1 Pack • ${p.packSize}${p.flavour ? ` • ${p.flavour}` : p.format ? ` • ${p.format}` : ""}`,
    promoBanner: p.rxRequired
      ? "Pharmacist-Verified Rx Care | Sealed Pharmacy Strip | Safe Doorstep Delivery"
      : "Free Delivery on Orders Above ₹499 · Lab-Tested & FSSAI Certified",
    mrpPrice,
    savingsAmount,
    perServingText: perServing,
    featureStrip: p.rxRequired
      ? [
          { label: "Rx Verified", icon: "shield" },
          { label: "GMP Certified", icon: "check" },
          { label: p.format || "Pharmacy Grade", icon: "pill" },
          { label: "Sealed Strip", icon: "leaf" },
          { label: "Fast Delivery", icon: "zap" },
        ]
      : [
          { label: "Daily Support", icon: "shield" },
          { label: "Lab-Tested", icon: "check" },
          { label: "100% Vegetarian", icon: "leaf" },
          { label: "FSSAI Compliant", icon: "sparkles" },
          { label: "No Rx Needed", icon: "heart" },
        ],
    embeddedBenefits: [
      {
        title: "TARGETED DAILY SUPPORT",
        description: p.fullBenefitBreakdown[0] || p.benefit,
        icon: p.rxRequired ? "pill" : "shield",
      },
      {
        title: "CLINICALLY GROUNDED FORMULA",
        description:
          p.fullBenefitBreakdown[1] ||
          `Formulated with ${p.activeIngredients} for reliable daily absorption.`,
        icon: "sparkles",
      },
      {
        title: "CONSISTENT ROUTINE CARE",
        description: p.fullBenefitBreakdown[2] || p.dosageGuide,
        icon: "zap",
      },
      {
        title: p.rxRequired ? "PHARMACIST VERIFIED" : "CLEAN LABEL PROMISE",
        description: p.precautions,
        icon: "check",
      },
    ],
    ingredientsList: ingredientParts.length > 0 ? ingredientParts : [p.activeIngredients],
    cleanBaseIngredients: `${p.storageInstructions} ${p.precautions}`,
    servingSizeLabel: p.packSize,
    supplementFacts: ingredientParts.map((ing) => ({
      nutrient: ing,
      amountPerServing: p.packSize,
      rdaPercent: p.rxRequired ? "Rx Standard" : "Standardized",
    })),
    lifestyleBannerUrl: EDITORIAL_IMAGES.familyBanner,
    editorialHeadlineLead: "Consistent daily care changes everything.",
    editorialHeadlineHighlight: `Why ${p.title} fits effortlessly into your routine.`,
    editorialParagraphs: [
      p.fullBenefitBreakdown[0] || p.benefit,
      `${p.fullBenefitBreakdown[1] || ""} ${p.dosageGuide}`.trim(),
    ],
    statProofCards: [
      {
        metric: "100%",
        label: "QUALITY VERIFIED",
        caption: "independently checked for potency, stability, and safety.",
      },
      {
        metric: p.packSize.split(" ")[0] || "30",
        label: "CONVENIENT PACK",
        caption: `${p.packSize} designed for easy daily adherence.`,
      },
      {
        metric: p.rxRequired ? "GMP" : "FSSAI",
        label: "CERTIFIED STANDARDS",
        caption: "manufactured in strictly audited healthcare facilities.",
      },
      {
        metric: "24–48h",
        label: "DOORSTEP DISPATCH",
        caption: "tamper-evident packaging delivered directly to your home.",
      },
    ],
    painPointCards: [
      {
        title: "Busy daily schedules.",
        caption: "Irregular meals and long workdays make consistent nutrition difficult.",
        imageUrl: EDITORIAL_IMAGES.painBreakfast,
      },
      {
        title: "Afternoon energy dips.",
        caption: "Supporting steady daily cellular nutrition keeps you feeling resilient.",
        imageUrl: EDITORIAL_IMAGES.painAfternoon,
      },
      {
        title: "Seasonal shifts.",
        caption: "Proactive everyday care helps your body stay prepared year-round.",
        imageUrl: EDITORIAL_IMAGES.painSeasonal,
      },
    ],
    chartHeadline: "Daily demands move fast. Consistent nutrition closes the gap.",
    chartDescription:
      "Taking a standardized daily serving helps maintain steady nutritional support throughout the day—avoiding irregular highs and lows.",
    chartPositiveLabel: `With ${p.title}`,
    chartNegativeLabel: "Unfilled Routine Gap",
    introducingTitle: `Introducing ${p.title}`,
    introducingSubtitle: p.benefit,
    introducingBannerUrl: p.imageUrl || EDITORIAL_IMAGES.introducingGummies,
    supportIntroHeading: `What ${p.title} supports. Every single day.`,
    supportIntroSubtitle: p.benefit,
    numberedSupportCards: [
      {
        number: "01",
        title: "Core Daily Benefit",
        description: p.fullBenefitBreakdown[0] || p.benefit,
        icon: "shield",
      },
      {
        number: "02",
        title: "Targeted Active Blend",
        description: p.fullBenefitBreakdown[1] || `Powered by ${p.activeIngredients}.`,
        icon: "sparkles",
      },
      {
        number: "03",
        title: "Simple Usage",
        description: p.dosageGuide,
        icon: "zap",
      },
      {
        number: "04",
        title: "Safe Storage & Handling",
        description: p.storageInstructions,
        icon: "leaf",
      },
    ],
    ingredientsGridTitle: "Key actives. Each with a purpose.",
    keyIngredientCells: [
      ...ingredientParts.slice(0, 5).map((ing, idx) => ({
        categoryTag: p.rxRequired ? "ACTIVE INGREDIENT" : "KEY NUTRIENT",
        title: ing,
        benefit:
          p.fullBenefitBreakdown[idx % p.fullBenefitBreakdown.length] || p.benefit,
        icon: (["shield", "sparkles", "zap", "heart", "leaf"] as FeatureIconKey[])[
          idx % 5
        ],
      })),
      {
        categoryTag: "FORMAT & QUALITY",
        title: p.format || p.flavour || p.packSize,
        benefit: p.dosageGuide,
        icon: "check" as FeatureIconKey,
      },
    ].slice(0, 6),
    relatedSlugs,
  };
}

export function getProductDetailProfile(slug: string): ProductDetailProfile {
  if (slug === "kids-multivitamin-gummies") {
    return KIDS_MULTIVITAMIN_PROFILE;
  }
  const storefrontProduct = getStorefrontProductBySlug(slug);
  if (storefrontProduct) {
    return buildGenericWellnessProfile(storefrontProduct);
  }
  return KIDS_MULTIVITAMIN_PROFILE;
}

/**
 * Strictly returns up to 3 non-Rx Daily Wellness products from STOREFRONT_PRODUCTS
 * for "You May Also Like" — never Rx medicines and never dummy spa products.
 */
export function getSafeDailyWellnessRecommendations(
  currentSlug: string,
): StorefrontProduct[] {
  const profile = getProductDetailProfile(currentSlug);
  const picks: StorefrontProduct[] = [];

  for (const slug of profile.relatedSlugs) {
    const match = getStorefrontProductBySlug(slug);
    if (match && !match.rxRequired && match.slug !== currentSlug) {
      picks.push(match);
    }
  }

  if (picks.length < 3) {
    for (const prod of STOREFRONT_PRODUCTS) {
      if (
        !prod.rxRequired &&
        prod.slug !== currentSlug &&
        !picks.some((p) => p.slug === prod.slug)
      ) {
        picks.push(prod);
      }
      if (picks.length >= 3) break;
    }
  }

  return picks.slice(0, 3);
}
